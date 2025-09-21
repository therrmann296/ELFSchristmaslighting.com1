import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { LogOut, Download, Eye, Phone, Mail, MessageSquare } from "lucide-react";
import type { QuoteRequest } from "@shared/schema";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedQuote, setSelectedQuote] = useState<QuoteRequest | null>(null);
  const [notes, setNotes] = useState("");

  // Check authentication
  const { data: authCheck } = useQuery({
    queryKey: ["/api/admin/check"],
    retry: false,
  });

  const authData = authCheck as { isAuthenticated?: boolean } | undefined;

  useEffect(() => {
    if (authData && !authData.isAuthenticated) {
      setLocation("/admin/login");
    }
  }, [authData, setLocation]);

  // Fetch quotes
  const { data: quotesData, isLoading } = useQuery({
    queryKey: ["/api/admin/quotes"],
    enabled: authData?.isAuthenticated === true,
  });

  const quotesResponse = quotesData as { data?: QuoteRequest[] } | undefined;
  const quotes = quotesResponse?.data || [];

  // Logout mutation
  const logoutMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/admin/logout");
      return response.json();
    },
    onSuccess: () => {
      queryClient.clear();
      setLocation("/admin/login");
      toast({
        title: "Logged Out",
        description: "You have been logged out successfully",
      });
    },
  });

  // Update status mutation
  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: any }) => {
      const response = await apiRequest("PATCH", `/api/admin/quotes/${id}/status`, updates);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/quotes"] });
      toast({
        title: "Updated",
        description: "Quote status updated successfully",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update quote status",
        variant: "destructive",
      });
    },
  });

  const handleStatusUpdate = (id: string, field: string, value: any) => {
    updateStatusMutation.mutate({ id, updates: { [field]: value } });
  };

  const handleNotesUpdate = (id: string) => {
    updateStatusMutation.mutate({ id, updates: { notes } }, {
      onSuccess: () => {
        setSelectedQuote(null);
        setNotes("");
        toast({
          title: "Notes Saved",
          description: "Admin notes updated successfully",
        });
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to save notes",
          variant: "destructive",
        });
      }
    });
  };

  const getStatusBadge = (quote: QuoteRequest) => {
    if (quote.completed) return <Badge variant="secondary">Completed</Badge>;
    if (quote.contacted) return <Badge variant="default">Contacted</Badge>;
    return <Badge variant="outline">New</Badge>;
  };

  const getBudgetRange = (budget: string) => {
    const ranges: Record<string, string> = {
      "1000-2000": "$1,000 - $2,000",
      "2000-3000": "$2,000 - $3,000", 
      "3000-5000": "$3,000 - $5,000",
      "5000+": "$5,000+"
    };
    return ranges[budget] || budget;
  };

  const getContactMethodIcon = (method: string) => {
    switch (method) {
      case "phone": return <Phone className="h-4 w-4" />;
      case "email": return <Mail className="h-4 w-4" />;
      case "text": return <MessageSquare className="h-4 w-4" />;
      default: return null;
    }
  };

  const exportQuotes = () => {
    window.open("/api/admin/quotes/export", "_blank");
  };

  if (!authData?.isAuthenticated) {
    return <div>Checking authentication...</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                E.L.F. Christmas Lighting
              </h1>
              <p className="text-gray-600 dark:text-gray-300">Admin Dashboard</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={exportQuotes}
                data-testid="button-export"
              >
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => logoutMutation.mutate()}
                data-testid="button-logout"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Quotes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="stat-total">
                {quotes.length}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">New Quotes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="stat-new">
                {quotes.filter((q: QuoteRequest) => !q.contacted && !q.completed).length}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Contacted</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="stat-contacted">
                {quotes.filter((q: QuoteRequest) => q.contacted && !q.completed).length}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="stat-completed">
                {quotes.filter((q: QuoteRequest) => q.completed).length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quotes Table */}
        <Card>
          <CardHeader>
            <CardTitle>Quote Requests</CardTitle>
            <CardDescription>
              Manage and track all customer quote requests
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8">Loading quotes...</div>
            ) : quotes.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No quote requests yet
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead>Budget</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {quotes.map((quote: QuoteRequest) => (
                      <TableRow key={quote.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium" data-testid={`quote-name-${quote.id}`}>
                              {quote.name}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {quote.address}
                            </div>
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getContactMethodIcon(quote.contactMethod)}
                            <div>
                              <div className="text-sm">{quote.email}</div>
                              <div className="text-sm text-muted-foreground">{quote.phone}</div>
                            </div>
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          <div className="text-sm">
                            {getBudgetRange(quote.budget)}
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          <div className="space-y-2">
                            {getStatusBadge(quote)}
                            <div className="flex space-x-1">
                              <Button
                                size="sm"
                                variant={quote.contacted ? "default" : "outline"}
                                onClick={() => handleStatusUpdate(quote.id, "contacted", !quote.contacted)}
                                data-testid={`button-contact-${quote.id}`}
                              >
                                {quote.contacted ? "Contacted" : "Mark Contacted"}
                              </Button>
                              <Button
                                size="sm"
                                variant={quote.completed ? "secondary" : "outline"}
                                onClick={() => handleStatusUpdate(quote.id, "completed", !quote.completed)}
                                data-testid={`button-complete-${quote.id}`}
                              >
                                {quote.completed ? "Completed" : "Complete"}
                              </Button>
                            </div>
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          <div className="text-sm">
                            {new Date(quote.createdAt).toLocaleDateString()}
                          </div>
                        </TableCell>
                        
                        <TableCell>
                          <div className="flex space-x-2">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button 
                                  size="sm" 
                                  variant="outline"
                                  onClick={() => {
                                    setSelectedQuote(quote);
                                    setNotes(quote.notes || "");
                                  }}
                                  data-testid={`button-view-${quote.id}`}
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl">
                                <DialogHeader>
                                  <DialogTitle>Quote Request Details</DialogTitle>
                                  <DialogDescription>
                                    {quote.name} - {new Date(quote.createdAt).toLocaleDateString()}
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4">
                                  <div className="grid grid-cols-2 gap-4">
                                    <div>
                                      <label className="text-sm font-medium">Email</label>
                                      <p className="text-sm">{quote.email}</p>
                                    </div>
                                    <div>
                                      <label className="text-sm font-medium">Phone</label>
                                      <p className="text-sm">{quote.phone}</p>
                                    </div>
                                    <div>
                                      <label className="text-sm font-medium">Budget</label>
                                      <p className="text-sm">{getBudgetRange(quote.budget)}</p>
                                    </div>
                                    <div>
                                      <label className="text-sm font-medium">How they heard</label>
                                      <p className="text-sm">{quote.hearAbout}</p>
                                    </div>
                                  </div>
                                  
                                  <div>
                                    <label className="text-sm font-medium">Address</label>
                                    <p className="text-sm">{quote.address}</p>
                                  </div>
                                  
                                  {quote.ideas && (
                                    <div>
                                      <label className="text-sm font-medium">Ideas/Requests</label>
                                      <p className="text-sm">{quote.ideas}</p>
                                    </div>
                                  )}
                                  
                                  {quote.photoUrl && (
                                    <div>
                                      <label className="text-sm font-medium">Uploaded Photo</label>
                                      <img 
                                        src={quote.photoUrl} 
                                        alt="Customer uploaded"
                                        className="max-w-full h-auto rounded-lg mt-2"
                                        data-testid="quote-photo"
                                      />
                                    </div>
                                  )}
                                  
                                  <div>
                                    <label className="text-sm font-medium">Admin Notes</label>
                                    <Textarea
                                      value={notes}
                                      onChange={(e) => setNotes(e.target.value)}
                                      placeholder="Add notes about this quote..."
                                      className="mt-2"
                                      data-testid="textarea-notes"
                                    />
                                    <Button
                                      className="mt-2"
                                      onClick={() => handleNotesUpdate(quote.id)}
                                      data-testid="button-save-notes"
                                    >
                                      Save Notes
                                    </Button>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
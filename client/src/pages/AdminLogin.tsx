import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isSetupMode, setIsSetupMode] = useState(false);

  const form = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const loginMutation = useMutation({
    mutationFn: async (data: LoginForm) => {
      const endpoint = isSetupMode ? "/api/admin/setup" : "/api/admin/login";
      const response = await apiRequest("POST", endpoint, data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: isSetupMode ? "Setup Complete" : "Login Successful",
        description: isSetupMode ? "Admin account created successfully" : "Welcome to the admin dashboard",
      });
      setLocation("/admin/dashboard");
    },
    onError: (error: any) => {
      const message = error?.message || "Authentication failed";
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
      
      // If login fails, suggest setup mode
      if (!isSetupMode && message.includes("Invalid credentials")) {
        setIsSetupMode(true);
        toast({
          title: "No Admin Account",
          description: "Creating your first admin account",
        });
      }
    },
  });

  const onSubmit = (data: LoginForm) => {
    loginMutation.mutate(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-900 via-green-800 to-red-900 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">
            {isSetupMode ? "Admin Setup" : "Admin Login"}
          </CardTitle>
          <CardDescription>
            {isSetupMode 
              ? "Create your admin account to manage quotes" 
              : "Sign in to manage quote requests"
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Username</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        type="text" 
                        placeholder="Enter username"
                        data-testid="input-username"
                        autoComplete="username"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input 
                        {...field} 
                        type="password" 
                        placeholder="Enter password"
                        data-testid="input-password"
                        autoComplete={isSetupMode ? "new-password" : "current-password"}
                      />
                    </FormControl>
                    <FormMessage />
                    {isSetupMode && (
                      <p className="text-sm text-muted-foreground">
                        Password must be at least 6 characters
                      </p>
                    )}
                  </FormItem>
                )}
              />

              <Button 
                type="submit" 
                className="w-full" 
                disabled={loginMutation.isPending}
                data-testid="button-login"
              >
                {loginMutation.isPending 
                  ? "Please wait..." 
                  : isSetupMode 
                    ? "Create Admin Account"
                    : "Sign In"
                }
              </Button>
            </form>
          </Form>
          
          {!isSetupMode && (
            <div className="mt-4 text-center">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setIsSetupMode(true)}
                data-testid="button-setup-mode"
              >
                First time? Create admin account
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
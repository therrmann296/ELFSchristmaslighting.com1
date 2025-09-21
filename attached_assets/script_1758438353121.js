// Mobile nav toggle
document.querySelector('.nav-toggle')?.addEventListener('click',()=>{
  document.querySelector('.nav')?.classList.toggle('open')
  document.querySelector('.nav')?.setAttribute('style','display:flex;flex-direction:column;gap:8px;background:#00000055;padding:12px;border-radius:8px')
})

// Scroll reveal for E-L-F rows
const rows = document.querySelectorAll('.elf-row')
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('visible'); io.unobserve(e.target)}
  })
},{threshold:.2})
rows.forEach(r=>io.observe(r))

// Falling snowflakes
const snow = document.querySelector('.elf-snow')
if(snow){
  const config=[
    ...[15,27,39,51,63,75,87,99].map((left,i)=>({left,cls:'large',text:'❄',delay:i*0.5,dur:8+2*i})),
    ...[25,40,55,70,85].map((left,i)=>({left,cls:'medium',text:'❅',delay:0.7*i,dur:6+1.5*i})),
    ...[10,64,91].map((left,i)=>({left,cls:'small',text:'✦',delay:0.6*i,dur:4+3*i}))
  ]
  config.forEach(c=>{
    const s=document.createElement('span')
    s.textContent=c.text
    s.className=c.cls
    s.style.left=c.left+'%'
    s.style.animationDuration=c.dur+'s'
    s.style.animationDelay=c.delay+'s'
    snow.appendChild(s)
  })
}

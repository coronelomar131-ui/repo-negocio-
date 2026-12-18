src=open('../cotizaciones/generar_cotizaciones.py').read(); exec(src[:src.index('docs={')])
extra='''.cv h1{font-size:26pt;margin-top:0}.rol{font-family:Archivo;font-weight:700;font-stretch:85%;font-size:13pt;color:#d9531e;margin-top:4px}
.contacto{font-size:9pt;color:#5b554d;margin-top:6px}.grid{display:grid;grid-template-columns:2fr 1fr;gap:26px;margin-top:6px}
.proy{margin-bottom:8px}.proy b{font-size:10.5pt}.proy p{color:#3a362f}.tags{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}
.tag{border:1px solid #d6ccba;border-radius:99px;padding:1px 8px;font-size:8.5pt;background:#f3eee6}'''
b=HEAD.replace('</style>',extra+'</style>')+f'''<div class="cv"><div class="cab"><div><h1 class="tit">Eduardo Omar Coronel Alatriste</h1>
<p class="rol">Desarrollador Full Stack · Sistemas a la medida para negocios</p>
<p class="contacto">Ciudad de México · omar@tallerdigitalomar.com · WhatsApp 56 6737 6938 · tallerdigitalomar.com</p></div>{LOGO}</div>
<div class="grid"><div>
<h2>Perfil</h2>
<p>Hago sistemas web para negocios mexicanos: ventas, inventario, cobranza, citas y cobros con link, conectados a WhatsApp, Mercado Pago y Mercado Libre. Trabajo con un flujo de desarrollo asistido por IA, lo que me permite entregar rápido y a buen precio. Empiezo por entender cómo trabaja el negocio hoy y diseño la herramienta a partir de eso, para que la usen desde el celular o la compu sin capacitación larga.</p>
<h2>Experiencia</h2>
<div class="proy"><b>Fundador y desarrollador · Taller Digital by Omar</b> <span class="mono" style="color:#8a8276">2026 – hoy</span>
<p>Diseño, desarrollo y despliegue de sistemas a la medida para pequeños negocios en CDMX. Atiendo al cliente de punta a punta: levantamiento, propuesta, desarrollo, capacitación y soporte.</p></div>
<h2>Proyectos</h2>
<div class="proy"><b>Sistema para refaccionaria (en uso diario)</b>
<p>Ventas con notas de entrega y de venta con folio, PDF enviado por WhatsApp, clientes con datos fiscales, cobranza y estados de cuenta, compras y utilidad por artículo, comisiones de vendedores y ligado de publicaciones de Mercado Libre.</p>
<div class="tags"><span class="tag">Firebase</span><span class="tag">WhatsApp</span><span class="tag">Mercado Libre</span><span class="tag">PDF</span></div></div>
<div class="proy"><b>Sitio y plataforma de Taller Digital</b> · tallerdigitalomar.com
<p>Sitio en Next.js con cobros en línea vía Mercado Pago (Checkout Pro y notificaciones de pago) y 17 demos interactivas por giro: taquería, pastelería, veterinaria, dentista, estética, taller, cerrajería, gimnasio, óptica, joyería y más.</p>
<div class="tags"><span class="tag">Next.js</span><span class="tag">React</span><span class="tag">TypeScript</span><span class="tag">Tailwind</span><span class="tag">Mercado Pago</span><span class="tag">Vercel</span></div></div>
<div class="proy"><b>Comandero para restaurantes</b> · proyecto propio
<p>Toma de órdenes por mesa, envío a cocina y corte de caja, pensado para fondas y restaurantes pequeños.</p></div>
</div><div>
<h2>Stack de trabajo</h2>
<ul><li>JavaScript y TypeScript</li><li>React y Next.js</li><li>HTML, CSS y Tailwind</li><li>Supabase y Firebase</li><li>REST APIs</li><li>Vercel (despliegue y dominios)</li><li>Desarrollo asistido por IA (Claude Code)</li></ul>
<h2>Integraciones</h2>
<ul><li>Mercado Pago (cobros con link y webhooks)</li><li>WhatsApp (mensajes y PDF)</li><li>Mercado Libre</li><li>Correo con dominio propio</li></ul>
<h2>Lo que entrego</h2>
<ul><li>Sistemas que funcionan en celular y compu</li><li>Diseño claro, sin capacitación larga</li><li>Propuesta por escrito y avances semanales</li><li>Garantía de 30 días y soporte mensual</li></ul>
<h2>Demos en vivo</h2>
<p style="font-size:9pt">tallerdigitalomar.com/demo/taller<br>tallerdigitalomar.com/demo/taqueria<br>tallerdigitalomar.com/demo/veterinaria</p>
</div></div></div></body></html>'''
open('cv.html','w').write(b)

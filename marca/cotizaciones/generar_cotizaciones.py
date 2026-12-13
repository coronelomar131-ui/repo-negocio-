import html
LOGO='''<svg viewBox="0 0 40 40" width="44" height="44"><rect x="1" y="1" width="38" height="38" rx="9" fill="#1d1b18"/><svg x="8" y="9" width="24" height="22" viewBox="300 300 512 480"><rect x="300" y="300" width="420" height="96" fill="#fbf8f2"/><rect x="420" y="300" width="100" height="480" fill="#fbf8f2"/><path d="M560 396 h80 a192 192 0 0 1 0 384 h-80 v-96 h80 a96 96 0 0 0 0 -192 h-80 z" fill="#d9531e"/></svg></svg>'''
CSS='''@page{size:Letter;margin:0}
*{margin:0;box-sizing:border-box}html{background:#fbf8f2}body{font-family:'Instrument Sans';color:#1d1b18;background:#fbf8f2;width:8.5in;padding:.45in .55in;font-size:9.5pt;line-height:1.38}
.mono{font-family:'JetBrains Mono';font-weight:700;letter-spacing:.12em;text-transform:uppercase;font-size:7.5pt}
.tit{font-family:Archivo;font-weight:800;font-stretch:78%}
.cab{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:1.5px solid #1d1b18;padding-bottom:14px}
.marca{display:flex;gap:10px;align-items:center}.marca b{font-family:Archivo;font-size:15pt;display:block;line-height:1}.marca span{color:#8a8276}
.datos{text-align:right;font-size:9pt;color:#5b554d}
h1{font-size:22pt;line-height:1;margin-top:14px}
.sub{color:#5b554d;margin-top:6px}
.campos{display:grid;grid-template-columns:1fr 1fr;gap:6px 24px;margin-top:12px}
.campo .mono{color:#8a8276}.linea{border-bottom:1px solid #c9bfae;height:20px;margin-top:2px}
h2{font-family:Archivo;font-weight:800;font-stretch:80%;font-size:13pt;margin-top:13px;margin-bottom:4px}
ul{padding-left:16px}li{margin:1px 0}
table{width:100%;border-collapse:collapse;margin-top:6px}td,th{padding:5px 8px;border-bottom:1px solid #e0d6c5;text-align:left;font-size:10pt}th{font-family:'JetBrains Mono';font-size:7.5pt;letter-spacing:.1em;text-transform:uppercase;color:#8a8276;font-weight:700}
.num{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.total td{font-weight:700;font-size:12pt;border-bottom:2px solid #1d1b18}
.nar{color:#d9531e}.dos{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.caja{border:1.5px dashed #d9531e;border-radius:10px;padding:10px 12px;margin-top:14px;background:#fbefe7}
.firmas{display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-top:26px}.firmas div{border-top:1px solid #1d1b18;padding-top:6px;font-size:9pt;color:#5b554d}
.pie{margin-top:24px;font-size:8.5pt;color:#8a8276;border-top:1px solid #e0d6c5;padding-top:10px}'''
HEAD='<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,700..900&family=Instrument+Sans:wght@400;600;700&family=JetBrains+Mono:wght@700&display=swap" rel="stylesheet"><style>'+CSS+'</style></head><body>'
def cab(tipo):
    return f'''<div class="cab"><div class="marca">{LOGO}<div><b>Taller Digital</b><span class="mono">by Omar</span></div></div>
<div class="datos"><p class="mono nar">{tipo}</p><p>Folio: COT-____</p><p>Fecha: ____ / ____ / ______</p><p>Vigencia: 15 días</p></div></div>'''
CLIENTE='''<div class="campos"><div class="campo"><p class="mono">Cliente</p><div class="linea"></div></div><div class="campo"><p class="mono">Negocio</p><div class="linea"></div></div>
<div class="campo"><p class="mono">WhatsApp</p><div class="linea"></div></div><div class="campo"><p class="mono">Correo</p><div class="linea"></div></div></div>'''
PIE='''<div class="pie">Taller Digital by Omar · Ciudad de México y a distancia en todo México · WhatsApp 56 6737 6938 · omar@tallerdigitalomar.com · tallerdigitalomar.com<br>Los pagos se hacen en línea con Mercado Pago en tallerdigitalomar.com/pagar, poniendo el folio de esta cotización.</div>'''
FIRMAS='<div class="firmas"><div>Omar · Taller Digital</div><div>Nombre y firma del cliente</div></div>'
def tabla(filas, precio, desc=True):
    rows=''.join(f'<tr><td>{a}</td><td class="num">${b:,.0f}</td></tr>' for a,b in filas)
    d=f'<tr><td>Descuento de arranque (primeros 3 negocios, 30%)</td><td class="num nar">− ${precio*0.3:,.0f}</td></tr>' if desc else ''
    tot=precio*(0.7 if desc else 1)
    return f'''<table><tr><th>Concepto</th><th class="num">Importe</th></tr>{rows}{d}
<tr class="total"><td>Total</td><td class="num">${tot:,.0f}</td></tr></table>
<p style="font-size:8.5pt;color:#8a8276;margin-top:4px">Precios en pesos mexicanos. Ajusta montos y quita el descuento si no aplica.</p>
<div class="dos" style="margin-top:12px"><div class="caja"><p class="mono nar">Forma de pago</p><p style="margin-top:4px">50% de anticipo para empezar: <b>${tot*0.5:,.0f}</b><br>50% al entregar: <b>${tot*0.5:,.0f}</b></p></div>
<div class="caja" style="border-color:#3e4a55;background:#eef0f1"><p class="mono" style="color:#3e4a55">Tiempo estimado</p><p style="margin-top:4px">______ semanas a partir del anticipo, con avances cada semana.</p></div></div>'''
COMUN='''<h2>Condiciones</h2><ul>
<li>Lo que no aparece en "Incluye" se cotiza aparte, por escrito, antes de hacerlo.</li>
<li>Incluye 2 rondas de ajustes durante el desarrollo. Cambios mayores después de aprobar una parte se cotizan aparte.</li>
<li>El cliente proporciona a tiempo la información que se necesite (productos, precios, clientes, logos).</li>
<li>Garantía de 30 días después de la entrega: si algo falla por error del sistema, se corrige sin costo.</li>
<li>El sistema y sus datos son del cliente. Los costos de servicios externos (dominio, hospedaje de pago, Mercado Pago, WhatsApp de pago) no están incluidos salvo que se diga.</li></ul>'''
docs={
'1-sistema-sencillo':('Cotización · Sistema sencillo','Sistema sencillo para tu negocio','Una herramienta enfocada en resolver una cosa bien, lista en poco tiempo.',
 ['Una función principal a elegir: agenda de citas, cobros con link de pago o catálogo con pedidos por WhatsApp','Funciona en celular y en compu','Avisos o recordatorios por WhatsApp (mensajes con liga)','Hasta 2 usuarios','Capacitación de 1 hora y guía rápida'],
 ['Inventario, facturación electrónica o reportes avanzados','Apps en tiendas de Apple o Google','Más de una sucursal'],
 [('Desarrollo del sistema sencillo',6000)]),
'2-negocio-completo':('Cotización · Negocio completo','Sistema completo para tu negocio','Ventas, inventario y cobranza en un solo lugar, hecho a partir de cómo ya trabajas.',
 ['Ventas con nota y folio consecutivo (PDF para mandar por WhatsApp)','Inventario que se descuenta solo al vender y aviso de lo que se acaba','Clientes, crédito y cobranza: quién debe y desde cuándo','Corte del día y reporte de ventas','Usuarios con permisos (dueño, vendedor)','Funciona en celular y en compu','Capacitación al equipo y 30 días de acompañamiento'],
 ['Conexión con Mercado Libre o asistente por WhatsApp (se cotizan aparte)','Facturación electrónica CFDI (se cotiza aparte)','Más de una sucursal'],
 [('Desarrollo del sistema completo',15000)]),
'3-a-la-medida':('Cotización · A la medida','Sistema a la medida','Para negocios con varias sucursales o que necesitan conectarse con otras plataformas.',
 ['Todo lo del sistema completo','________________________________________','________________________________________','________________________________________'],
 ['________________________________________','________________________________________'],
 None),
'4-soporte-mensual':('Propuesta · Soporte mensual','Soporte mensual','Para que el sistema siga funcionando y se ajuste cuando tu negocio cambie.',
 ['Respaldos de la información','Corrección de fallas sin costo','Hasta ______ horas al mes de ajustes pequeños','Atención por WhatsApp en horario de ______ a ______','Actualizaciones de seguridad'],
 ['Funciones nuevas grandes (se cotizan aparte)','Costos de servicios externos'],
 'soporte'),
}
for k,(tipo,t,sub,inc,noinc,precio) in docs.items():
    body=HEAD+cab(tipo)+f'<h1 class="tit">{t}</h1><p class="sub">{sub}</p>'+CLIENTE
    body+='<div class="dos"><div><h2>Incluye</h2><ul>'+''.join(f'<li>{x}</li>' for x in inc)+'</ul></div><div><h2>No incluye</h2><ul>'+''.join(f'<li>{x}</li>' for x in noinc)+'</ul></div></div>'
    body+='<h2>Precio</h2>'
    if precio=='soporte':
        body+='''<table><tr><th>Plan</th><th class="num">Mensualidad</th></tr><tr><td>Soporte básico (negocio sencillo)</td><td class="num">$600</td></tr><tr><td>Soporte completo (negocio completo)</td><td class="num">$1,000</td></tr><tr class="total"><td>Plan elegido: ______________</td><td class="num">$______</td></tr></table>
<div class="caja"><p class="mono nar">Forma de pago</p><p style="margin-top:4px">Pago mensual por adelantado en tallerdigitalomar.com/pagar (concepto "Mensualidad de soporte"). Se puede cancelar avisando con 15 días de anticipación.</p></div>'''
        body+='<h2>Condiciones</h2><ul><li>Las horas no usadas en el mes no se acumulan.</li><li>Lo que pase de las horas incluidas se cotiza aparte, por escrito.</li><li>Si el pago se atrasa más de 10 días, el soporte se pausa hasta regularizarse; el sistema sigue funcionando.</li></ul>'
    elif precio is None:
        body+='''<table><tr><th>Concepto</th><th class="num">Importe</th></tr><tr><td>______________________________</td><td class="num">$______</td></tr><tr><td>______________________________</td><td class="num">$______</td></tr><tr><td>______________________________</td><td class="num">$______</td></tr>
<tr class="total"><td>Total</td><td class="num">$______</td></tr></table>
<div class="dos" style="margin-top:12px"><div class="caja"><p class="mono nar">Forma de pago</p><p style="margin-top:4px">______% de anticipo y el resto en ______ pagos contra avances.</p></div><div class="caja" style="border-color:#3e4a55;background:#eef0f1"><p class="mono" style="color:#3e4a55">Tiempo estimado</p><p style="margin-top:4px">______ semanas, con avances cada semana.</p></div></div>'''+COMUN
    else:
        body+=tabla(precio, sum(p for _,p in precio))+COMUN
    body+=FIRMAS+PIE+'</body></html>'
    body=body.replace("tabla(precio","")
    open(k+'.html','w').write(body)

# Propuesta formal para Servicio Automotriz Especializado (taller SAE)
src=open('generar_cotizaciones.py').read(); exec(src[:src.index('docs={')])
cab_html=f'''<div class="cab"><div class="marca">{LOGO}<div><b>Taller Digital</b><span class="mono">by Omar</span></div></div>
<div class="datos"><p class="mono nar">Propuesta de proyecto</p><p>Folio: PROP-001</p><p>Fecha: 17 / 12 / 2026</p><p>Vigencia: 15 días</p></div></div>'''
b=HEAD+cab_html+'''<h1 class="tit">Sistema para su taller</h1>
<p class="sub">Para: <b>Servicio Automotriz Especializado</b> · Coyoacán, CDMX</p>
<p style="margin-top:8px">Un sistema sencillo para llevar cada carro desde que entra hasta que se entrega: qué se le hace, en qué va, cuánto cuesta, y avisarle al cliente por WhatsApp. Se usa desde el celular o la compu, sin instalar nada.</p>
<div class="dos"><div><h2>Incluye</h2><ul>
<li>Órdenes de servicio: cliente, vehículo, placas y trabajo</li>
<li>Avance de cada carro: Recibido, Diagnóstico, En reparación, Listo</li>
<li>Cotizaciones para que el cliente las apruebe</li>
<li>Aviso al cliente por WhatsApp con un clic</li>
<li>Historial por cliente y por vehículo</li>
<li>Resumen de lo cobrado en el día y en el mes</li>
<li>Hasta 3 usuarios · capacitación de 1 hora</li></ul></div>
<div><h2>No incluye</h2><ul>
<li>Inventario de refacciones (se cotiza aparte)</li>
<li>Facturación electrónica CFDI (se cotiza aparte)</li>
<li>Avisos automáticos por WhatsApp (opcional, ver abajo)</li></ul>
<div class="caja"><p class="mono nar">Semana de prueba sin costo</p><p style="margin-top:4px">Se lo instalamos y lo usa <b>7 días con sus servicios reales</b>. Si le sirve, lo contrata. Si no, no paga nada.</p></div></div></div>
<h2>Precio</h2>
<table><tr><th>Concepto</th><th class="num">Importe</th></tr>
<tr><td>Sistema para el taller, con todo lo de "Incluye"</td><td class="num">$2,000</td></tr>
<tr class="total"><td>Total (pago único)</td><td class="num">$2,000</td></tr>
<tr><td style="color:#5b554d">Opcional · Configuración de avisos automáticos por WhatsApp</td><td class="num" style="color:#5b554d">$1,500</td></tr></table>
<p style="font-size:8.5pt;color:#8a8276;margin-top:4px">Precios en pesos mexicanos. Se paga al terminar la semana de prueba, solo si decide quedarse con el sistema.</p>
<div class="dos" style="margin-top:4px"><div><h2>Avisos por WhatsApp</h2><ul>
<li><b>Con un clic (incluido):</b> el sistema arma el mensaje y usted solo presiona enviar desde su WhatsApp. Sin costo.</li>
<li><b>Automático (opcional):</b> los mensajes salen solos. Usa la plataforma oficial de WhatsApp de Meta, que cobra unos centavos por mensaje directamente al taller, y requiere un número dado de alta en WhatsApp Business. Nosotros hacemos la configuración.</li></ul></div>
<div><h2>Hospedaje</h2><ul>
<li>La app va en Vercel y la base de datos en Supabase.</li>
<li>Para el volumen de un taller entra en sus planes gratuitos: <b>no paga hospedaje mensual</b>.</li>
<li>Las cuentas quedan a su nombre: el sistema y la información son suyos.</li>
<li>Si un día crece mucho, el plan de paga cuesta alrededor de $20 USD al mes.</li></ul></div></div>
<h2>Condiciones</h2><ul>
<li>Incluye 2 rondas de ajustes. Funciones nuevas se cotizan aparte, por escrito, antes de hacerlas.</li>
<li>Garantía de 30 días después de la entrega: si algo falla por error del sistema, se corrige sin costo.</li>
<li>Soporte mensual opcional desde $600 al mes (respaldos, ajustes pequeños y atención por WhatsApp).</li></ul>
'''+FIRMAS+PIE+'</body></html>'
open('propuesta-sae.html','w').write(b)

import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable, KeepTogether
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY

def build_pdf():
    pdf_filename = "c:/Users/JoshuaGonzalez/Desktop/backup/Documents/Joshua/Proyectos/TPF/Respuesta_2_Investigacion_y_Validacion_de_Mercado.pdf"
    
    # Page setup - A4 / Letter with 36pt (0.5in) margins for optimal 1.5 - 2 page layout
    doc = SimpleDocTemplate(
        pdf_filename,
        pagesize=letter,
        leftMargin=36,
        rightMargin=36,
        topMargin=36,
        bottomMargin=36
    )

    styles = getSampleStyleSheet()

    # Custom Palette
    COLOR_TEAL = colors.HexColor("#08282D")
    COLOR_BROWN = colors.HexColor("#7A4E2B")
    COLOR_DARK = colors.HexColor("#1A252C")
    COLOR_MUTED = colors.HexColor("#556B72")
    COLOR_BG_LIGHT = colors.HexColor("#F2F6F7")
    COLOR_ACCENT = colors.HexColor("#2E7D32")

    # Custom Styles
    style_header = ParagraphStyle(
        'HeaderBanner',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.5,
        textColor=COLOR_BROWN,
        alignment=TA_LEFT,
        spaceAfter=4
    )

    style_title = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=18,
        leading=22,
        textColor=COLOR_TEAL,
        spaceAfter=4
    )

    style_subtitle = ParagraphStyle(
        'DocSubTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Oblique',
        fontSize=10.5,
        leading=14,
        textColor=COLOR_MUTED,
        spaceAfter=10
    )

    style_h2 = ParagraphStyle(
        'SectionH2',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=13,
        leading=16,
        textColor=COLOR_TEAL,
        spaceBefore=10,
        spaceAfter=5
    )

    style_h3 = ParagraphStyle(
        'SectionH3',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=10.5,
        leading=13,
        textColor=COLOR_BROWN,
        spaceBefore=6,
        spaceAfter=4
    )

    style_body = ParagraphStyle(
        'BodyTextCustom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=13.5,
        textColor=COLOR_DARK,
        alignment=TA_JUSTIFY,
        spaceAfter=6
    )

    style_bullet = ParagraphStyle(
        'BulletCustom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=13,
        textColor=COLOR_DARK,
        leftIndent=12,
        spaceAfter=4
    )

    style_table_header = ParagraphStyle(
        'TableHeader',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8.5,
        leading=10.5,
        textColor=colors.white,
        alignment=TA_CENTER
    )

    style_table_cell = ParagraphStyle(
        'TableCell',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8,
        leading=10.5,
        textColor=COLOR_DARK,
        alignment=TA_LEFT
    )

    style_table_cell_bold = ParagraphStyle(
        'TableCellBold',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=8,
        leading=10.5,
        textColor=COLOR_TEAL,
        alignment=TA_LEFT
    )

    elements = []

    # 1. Header Banner & Title
    elements.append(Paragraph("UNIVERSIDAD NACIONAL DEL LITORAL — LICENCIATURA EN ADMINISTRACIÓN AGRARIA", style_header))
    elements.append(Paragraph("2. Investigación y Validación de Mercado", style_title))
    elements.append(Paragraph("Segmentación de clientes, diagnóstico competitivo y validación empírica en el Espinal entrerriano", style_subtitle))
    elements.append(HRFlowable(width="100%", thickness=1.5, color=COLOR_BROWN, spaceAfter=10))

    # 2. Segmento de Mercado
    elements.append(Paragraph("2.1. Segmento de Mercado y Cliente Objetivo", style_h2))
    
    p1 = ("El segmento de mercado objetivo está constituido por <b>productores y administradores de explotaciones ganaderas extensivas</b> "
          "(planteos de cría, recría y sistemas mixtos) localizados en el <b>norte de la provincia de Entre Ríos</b>, abarcando "
          "principalmente los departamentos de San José de Feliciano, Federal y La Paz. Estos establecimientos forman parte de la "
          "<b>Ecorregión del Espinal entrerriano</b>, una zona caracterizada por la presencia de bosques nativos y potreros "
          "sometidos a la invasión paulatina de vegetación arbustiva no deseada.")
    elements.append(Paragraph(p1, style_body))

    p2 = ("Dentro de esta población, el foco prioritario se concentra en los <b>pequeños y medianos productores ganaderos</b>. "
          "Este grupo representa la mayoría del tejido productivo regional y se caracteriza por mantener métodos de monitoreo "
          "tradicionales (recorridas a pie o a caballo). Al carecer de herramientas digitales georreferenciadas, se les dificulta "
          "dimensionar con exactitud la superficie invadida por leñosas, calcular la pérdida real de pasto forrajero y definir una "
          "estrategia de limpieza eficiente y sin riesgos regulatorios.")
    elements.append(Paragraph(p2, style_body))

    elements.append(Paragraph("Perfil resumido del cliente objetivo:", style_h3))
    elements.append(Paragraph("• <b>Ubicación geográfica:</b> Norte de Entre Ríos (Feliciano, Federal, La Paz - Espinal).", style_bullet))
    elements.append(Paragraph("• <b>Sistema productivo:</b> Ganadería extensiva de cría/recría sobre pastizales y monte nativo.", style_bullet))
    elements.append(Paragraph("• <b>Problemática principal:</b> Invasión de <i>Vachellia caven</i> (aromito/espinillo), renovales y chilcas.", style_bullet))
    elements.append(Paragraph("• <b>Nivel tecnológico:</b> Digitalización media-baja. Dependen de la contratación a terceros.", style_bullet))
    elements.append(Paragraph("• <b>Toma de decisiones:</b> Intuitiva, fragmentada en bordes accesibles y sin consulta previa al OTBN.", style_bullet))

    elements.append(Spacer(1, 6))

    # 3. Análisis de Competencia
    elements.append(Paragraph("2.2. Análisis de Competencia Directa e Indirecta", style_h2))

    p3 = ("<b>A. Competencia Directa:</b> Prestadores de servicios agtech y operadores de drones agrícolas regionales. "
          "Aunque ofrecen fotografía aérea o mapas de verdor genéricos (NDVI), presentan una limitación crítica: "
          "<b>no identifican la especie leñosa invasora específica</b> mediante inteligencia artificial ni <b>integran "
          "las capas legales del Ordenamiento Territorial de Bosques Nativos (OTBN - Ley 10.284 de Entre Ríos)</b>. "
          "Por lo tanto, entregan imágenes sin diagnóstico jurídico ni receta de prescripción.")
    elements.append(Paragraph(p3, style_body))

    p4 = ("<b>B. Competencia Indirecta / Métodos Tradicionales:</b> Métodos de control físico o químico convencional, "
          "tales como el uso de maquinaria pesada (topadoras/rolo), desmalezadoras terrestres y cuadrillas de limpieza manual. "
          "Si bien solucionan temporalmente el problema, acarrean <b>muy elevados costos por hectárea, compactación del suelo</b> "
          "y un <b>alto riesgo de incurrir en infracciones ambientales severas</b> por intervención en áreas protegidas.")
    elements.append(Paragraph(p4, style_body))

    elements.append(Paragraph("Matriz Comparativa de Alternativas en el Mercado:", style_h3))

    # Table setup
    table_data = [
        [
            Paragraph("Alternativa / Solución", style_table_header),
            Paragraph("Relevamiento Digital", style_table_header),
            Paragraph("Identificación IA (YOLO)", style_table_header),
            Paragraph("Cruce Legal OTBN (Ley 10.284)", style_table_header),
            Paragraph("Impacto en Suelo / Compactación", style_table_header),
            Paragraph("Principales Limitaciones", style_table_header),
        ],
        [
            Paragraph("Nuestra Propuesta<br/>(Dron + IA + OTBN)", style_table_cell_bold),
            Paragraph("Alta Precisión", style_table_cell),
            Paragraph("Sí (Aromito)", style_table_cell),
            Paragraph("Sí (Automatizado)", style_table_cell),
            Paragraph("Cero Impacto", style_table_cell),
            Paragraph("Servicio técnico especializado", style_table_cell),
        ],
        [
            Paragraph("Dron Genérico / NDVI", style_table_cell),
            Paragraph("Medio / Alto", style_table_cell),
            Paragraph("No (Sólo verdor)", style_table_cell),
            Paragraph("No incluye", style_table_cell),
            Paragraph("Cero Impacto", style_table_cell),
            Paragraph("Sin diagnóstico legal ni especie", style_table_cell),
        ],
        [
            Paragraph("Topadora / Rolo Fardero", style_table_cell),
            Paragraph("No realiza", style_table_cell),
            Paragraph("No realiza", style_table_cell),
            Paragraph("No incluye", style_table_cell),
            Paragraph("Alta Compactación", style_table_cell),
            Paragraph("Muy costoso; riesgo de multas", style_table_cell),
        ],
        [
            Paragraph("Mosquito Terrestre", style_table_cell),
            Paragraph("No realiza", style_table_cell),
            Paragraph("No realiza", style_table_cell),
            Paragraph("No incluye", style_table_cell),
            Paragraph("Compactación Media", style_table_cell),
            Paragraph("Inaccesible en monte denso", style_table_cell),
        ],
        [
            Paragraph("Recorrida Tradicional", style_table_cell),
            Paragraph("Subjetivo", style_table_cell),
            Paragraph("Visual a ojo", style_table_cell),
            Paragraph("No incluye", style_table_cell),
            Paragraph("Sin Impacto", style_table_cell),
            Paragraph("Lenta, sesgada, cubre bordes", style_table_cell),
        ],
    ]

    t = Table(table_data, colWidths=[95, 75, 75, 80, 80, 135])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), COLOR_TEAL),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.white),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
        ('TOPPADDING', (0, 0), (-1, -1), 5),
        ('LEFTPADDING', (0, 0), (-1, -1), 4),
        ('RIGHTPADDING', (0, 0), (-1, -1), 4),
        ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor("#D0D7D9")),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, COLOR_BG_LIGHT]),
    ]))

    elements.append(t)
    elements.append(Spacer(1, 10))

    # 4. Validación Empírica
    elements.append(Paragraph("2.3. Validación Empírica de la Propuesta", style_h2))

    p5 = ("Las entrevistas en profundidad realizadas a productores ganaderos del norte de Entre Ríos confirmaron que la "
          "invasión de renovales es una problemática crítica que limita directamente la capacidad de carga animal. "
          "Los hallazgos empíricos más relevantes fueron los siguientes:")
    elements.append(Paragraph(p5, style_body))

    elements.append(Paragraph("1. <b>Conciencia del problema sin precisión de superficie:</b> Todos los productores saben que pierden pasto, pero ninguno conoce la cantidad exacta de hectáreas afectadas en su campo.", style_bullet))
    elements.append(Paragraph("2. <b>Manejo parcial y perimetral:</b> Las tareas de control se concentran de forma intuitiva en los bordes de fácil acceso, dejando inactivas las áreas internas o del fondo por dificultad de recorrido.", style_bullet))
    elements.append(Paragraph("3. <b>Alto riesgo por desconocimiento normativo:</b> La totalidad de los entrevistados interviene sin consultar previamente el mapa del OTBN (Ley 10.284), quedando expuestos a severas multas ambientales.", style_bullet))
    elements.append(Paragraph("4. <b>Interés en soluciones con valor agregado:</b> Mostraron alta predisposición a contratar el servicio de monitoreo por dron, condicionado a que el informe entregue un mapa claro de prescripción legal y el retorno económico estimado en pasto recuperado.", style_bullet))

    elements.append(Spacer(1, 10))
    elements.append(HRFlowable(width="100%", thickness=0.5, color=COLOR_MUTED, spaceAfter=6))
    elements.append(Paragraph("Documento generado para el Trabajo Final de Carrera (TFC) — Licenciatura en Administración Agraria (UNL)", ParagraphStyle('FooterNote', parent=styles['Normal'], fontName='Helvetica-Oblique', fontSize=8, textColor=COLOR_MUTED, alignment=TA_CENTER)))

    # Build PDF
    doc.build(elements)
    print("PDF generado exitosamente en:", pdf_filename)

if __name__ == "__main__":
    build_pdf()

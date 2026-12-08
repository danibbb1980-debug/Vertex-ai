# Fonte única dos serviços. Rode `python3 build/render.py` para regerar index.html.
# Formato: (nome, descrição ou None, duração, preço)
SERVICES = [
    ("avaliacao", "Avaliação", [
        ("Avaliação Capilar", "Grátis de terça a quinta. Aos sábados, R$ 60.", "15 min", "Grátis"),
        ("Avaliação para Mechas", "O valor é abatido do serviço se fechado no mesmo dia.", "1h", "R$ 60"),
    ]),
    ("corte", "Corte", [
        ("Corte", "Análise capilar, consultoria e corte personalizado.", "1h", "R$ 140"),
        ("Corte Masculino", "Corte com consultoria capilar.", "1h", "R$ 60"),
        ("Corte Masculino Cabelo Longo", None, "1h", "R$ 135"),
        ("Corte e Barba", None, "1h", "R$ 80"),
        ("Corte de Franja", None, "10 min", "R$ 60"),
        ("Higienização + Secagem", None, "20 min", "a partir de R$ 70"),
    ]),
    ("tratamentos", "Tratamentos", [
        ("Botox Capilar", None, "2h", "a partir de R$ 250"),
        ("Help Capilar", None, "1h", "R$ 160"),
        ("Recarga de Nutrientes", None, "1h", "R$ 150"),
        ("Regeneração Capilar", None, "30 min", "R$ 170"),
    ]),
    ("combos", "Combos", [
        ("Corte e Regeneração Capilar", None, "1h", "R$ 235"),
        ("Combo Regeneração Capilar", "Duas sessões.", "1h", "R$ 290"),
        ("3 Sessões de Lowell Pro", None, "40 min", "R$ 420"),
    ]),
    ("coloracao", "Coloração", [
        ("Moreno Iluminado", "Com corte e tratamento de cortesia no mesmo dia.", "4h", "a partir de R$ 580"),
        ("Moreno Iluminado Freehands", None, "3h", "a partir de R$ 450"),
        ("Coloração / Tonalização", "Com produtos trazidos pela cliente.", "2h", "a partir de R$ 180"),
        ("Coloração Global", None, "2h", "a partir de R$ 70"),
        ("Coloração de Raiz", None, "1h", "a partir de R$ 120"),
        ("Tonalização", None, "1h", "R$ 120"),
    ]),
    ("finalizacao", "Finalização", [
        ("Finalização de Cachos", "Higienização, finalização e secagem.", "1h", "a partir de R$ 79,90"),
        ("Escova Lisa", None, "30 min", "a partir de R$ 79,90"),
        ("Escova Modelada", "Curto R$ 60 · médio R$ 120 · longo R$ 150 · Rapunzel R$ 180.", "1h", "a partir de R$ 79,90"),
        ("Baby Liss / Cachos", None, "1h", "a partir de R$ 129"),
        ("Penteado", None, "1h", "R$ 195"),
        ("Penteado de Noiva", None, "2h", "R$ 250"),
    ]),
    ("unhas", "Unhas", [
        ("Manicure", None, "1h", "R$ 40"),
        ("Pedicure", None, "1h", "R$ 40"),
        ("Manicure e Pedicure", None, "2h", "R$ 75"),
        ("Esmaltação — Mãos", None, "20 min", "R$ 25"),
        ("Esmaltação em Gel — Mãos", None, "1h30", "R$ 60"),
        ("Esmaltação em Gel — Pés", None, "1h30", "R$ 60"),
        ("Esmaltação em Gel — Mãos e Pés", None, "2h", "R$ 120"),
        ("Blindagem em Unhas Naturais", "Em gel.", "1h", "R$ 60"),
        ("Spa dos Pés", None, "1h30", "R$ 80"),
        ("Esmaltação Infantil", "Sem cuticulagem, com esmaltes à base de água.", "15 min", "R$ 30"),
        ("Manicure Masculina", None, "30 min", "R$ 40"),
        ("Pedicure Masculina", None, "1h", "R$ 40"),
        ("Manicure e Pedicure Masculina", None, "1h30", "R$ 75"),
    ]),
    ("depilacao", "Depilação", [
        ("Depilação a Laser Definitiva", "Três partes do corpo.", "2h", "R$ 280"),
    ]),
]

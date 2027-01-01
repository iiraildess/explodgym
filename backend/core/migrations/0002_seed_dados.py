from django.apps import apps
from django.db import migrations


def seed(apps, schema_editor):
    Unidade = apps.get_model("core", "Unidade")
    Plano = apps.get_model("core", "Plano")
    Horario = apps.get_model("core", "Horario")

    cancela, _ = Unidade.objects.get_or_create(
        slug="explod-gym",
        defaults={
            "nome": "Explod Gym",
            "bairro": "Cancela",
            "endereco": "Av. Dr. José Ribamar Pacheco, 387",
            "cep": "64804-330",
            "cidade": "Floriano - PI",
            "instagram": "@explodgym",
            "instagram_url": "https://www.instagram.com/explodgym/",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=Explod+Gym+Cancela+Floriano+PI",
            "descricao": "Unidade original da Explod Gym, em Cancela. Espaço amplo e arejado, com ampla variedade de máquinas de musculação e flexibilidade de horários.",
            "foto": "/fotos/explod-gym.png",
        },
    )

    centro, _ = Unidade.objects.get_or_create(
        slug="explod-gym-3",
        defaults={
            "nome": "Explod Gym 3",
            "bairro": "Centro",
            "endereco": "Rua Alfredo Estrela, 195",
            "cep": "64800-134",
            "cidade": "Floriano - PI",
            "instagram": "@explodgym3",
            "instagram_url": "https://www.instagram.com/explodgym3/",
            "google_maps_url": "https://www.google.com/maps/search/?api=1&query=Explod+Gym+3+Alfredo+Estrela+Floriano+PI",
            "descricao": "Unidade mais nova da Explod Gym, no Centro de Floriano. Estrutura moderna, máquinas de alta qualidade e funcionamento até as 22h.",
        },
    )

    for unidade in (cancela, centro):
        Plano.objects.get_or_create(
            unidade=unidade,
            nome="Mensalidade",
            defaults={
                "descricao": "Acesso livre à musculação em todos os horários de funcionamento da unidade.",
                "preco": "Consulte",
                "destaque": False,
            },
        )
        Plano.objects.get_or_create(
            unidade=unidade,
            nome="Diária / Avulsa",
            defaults={
                "descricao": "Treino avulso para quem quer conhecer a academia antes de assinar.",
                "preco": "Consulte",
                "destaque": False,
            },
        )
        Plano.objects.get_or_create(
            unidade=unidade,
            nome="Plano Estudante",
            defaults={
                "descricao": "Condições especiais para estudantes. Apresente documento na unidade.",
                "preco": "Consulte",
                "destaque": True,
            },
        )

    dias_semana = [
        ("seg", "Segunda", "05:00", "23:00"),
        ("ter", "Terça", "05:30", "23:00"),
        ("qua", "Quarta", "05:00", "23:00"),
        ("qui", "Quinta", "05:00", "23:00"),
        ("sex", "Sexta", "05:00", "23:00"),
        ("sab", "Sábado", "09:00 - 12:00 / 16:00 - 19:00", "-"),
        ("dom", "Domingo", "09:00 - 12:00", "-"),
    ]
    for unidade in (cancela, centro):
        for ordem, (dia, label, abertura, fechamento) in enumerate(dias_semana):
            Horario.objects.get_or_create(
                unidade=unidade,
                dia=dia,
                defaults={
                    "label": label,
                    "abertura": abertura,
                    "fechamento": fechamento,
                    "ordem": ordem,
                },
            )


class Migration(migrations.Migration):
    dependencies = [("core", "0001_initial")]

    operations = [migrations.RunPython(seed, migrations.RunPython.noop)]

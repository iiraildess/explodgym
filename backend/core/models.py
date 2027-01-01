from django.db import models


class Unidade(models.Model):
    slug = models.SlugField(unique=True)
    nome = models.CharField(max_length=120)
    bairro = models.CharField(max_length=120)
    endereco = models.CharField(max_length=255)
    cep = models.CharField(max_length=12)
    cidade = models.CharField(max_length=120, default="Floriano - PI")
    instagram = models.CharField(max_length=60, blank=True)
    instagram_url = models.URLField(blank=True)
    google_maps_url = models.URLField(blank=True)
    descricao = models.TextField(blank=True)
    foto = models.CharField(max_length=255, blank=True)
    telefone = models.CharField(max_length=30, default="(89) 99431-9500")
    email = models.EmailField(default="explodgym@gmail.com")

    class Meta:
        ordering = ["id"]

    def __str__(self):
        return self.nome


class Horario(models.Model):
    unidade = models.ForeignKey(Unidade, on_delete=models.CASCADE, related_name="horarios")
    dia = models.CharField(max_length=10)
    label = models.CharField(max_length=20)
    abertura = models.CharField(max_length=40)
    fechamento = models.CharField(max_length=40, blank=True)
    ordem = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["ordem"]

    def __str__(self):
        return f"{self.unidade.nome} — {self.label}"


class Plano(models.Model):
    unidade = models.ForeignKey(Unidade, on_delete=models.CASCADE, related_name="planos")
    nome = models.CharField(max_length=120)
    descricao = models.TextField(blank=True)
    preco = models.CharField(max_length=60, default="Consulte")
    destaque = models.BooleanField(default=False)
    ordem = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["ordem", "id"]

    def __str__(self):
        return f"{self.unidade.nome} — {self.nome}"


class AgendamentoMatricula(models.Model):
    STATUS_CHOICES = [
        ("pendente", "Pendente"),
        ("confirmado", "Confirmado"),
        ("concluido", "Concluído"),
        ("cancelado", "Cancelado"),
    ]

    nome = models.CharField(max_length=160)
    telefone = models.CharField(max_length=30)
    email = models.EmailField(blank=True)
    unidade = models.CharField(max_length=120)
    data_horario = models.CharField(max_length=120, verbose_name="Data/horário preferido")
    mensagem = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="pendente")
    criado_em = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-criado_em"]

    def __str__(self):
        return f"{self.nome} — {self.unidade} — {self.criado_em:%d/%m/%Y %H:%M}"


class MensagemContato(models.Model):
    nome = models.CharField(max_length=160)
    email = models.EmailField()
    telefone = models.CharField(max_length=30, blank=True)
    unidade = models.CharField(max_length=120, blank=True)
    mensagem = models.TextField()
    criado_em = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.nome} — {self.criado_em:%d/%m/%Y %H:%M}"

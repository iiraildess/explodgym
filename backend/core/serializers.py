from rest_framework import serializers

from .models import AgendamentoMatricula, Horario, MensagemContato, Plano, Unidade


class HorarioSerializer(serializers.ModelSerializer):
    class Meta:
        model = Horario
        fields = ["dia", "label", "abertura", "fechamento"]


class PlanoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Plano
        fields = ["nome", "descricao", "preco", "destaque"]


class UnidadeSerializer(serializers.ModelSerializer):
    horarios = HorarioSerializer(many=True, read_only=True)
    planos = PlanoSerializer(many=True, read_only=True)

    class Meta:
        model = Unidade
        fields = [
            "slug",
            "nome",
            "bairro",
            "endereco",
            "cep",
            "cidade",
            "instagram",
            "instagram_url",
            "google_maps_url",
            "descricao",
            "foto",
            "telefone",
            "email",
            "horarios",
            "planos",
        ]


class AgendamentoMatriculaSerializer(serializers.ModelSerializer):
    class Meta:
        model = AgendamentoMatricula
        fields = [
            "id",
            "nome",
            "telefone",
            "email",
            "unidade",
            "data_horario",
            "mensagem",
            "status",
            "criado_em",
        ]
        read_only_fields = ["id", "status", "criado_em"]


class MensagemContatoSerializer(serializers.ModelSerializer):
    class Meta:
        model = MensagemContato
        fields = ["nome", "email", "telefone", "unidade", "mensagem"]

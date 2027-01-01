from django.conf import settings
from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import AgendamentoMatricula, MensagemContato, Unidade
from .serializers import (
    AgendamentoMatriculaSerializer,
    MensagemContatoSerializer,
    UnidadeSerializer,
)


def _admin_autorizado(request):
    return request.headers.get("X-Admin-Key") == settings.ADMIN_API_KEY


class UnidadeViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Unidade.objects.prefetch_related("horarios", "planos")
    serializer_class = UnidadeSerializer
    lookup_field = "slug"


class AgendamentoViewSet(viewsets.GenericViewSet):
    serializer_class = AgendamentoMatriculaSerializer
    queryset = AgendamentoMatricula.objects.all()

    def list(self, request):
        if not _admin_autorizado(request):
            return Response({"detail": "Não autorizado."}, status=status.HTTP_403_FORBIDDEN)
        return Response(self.get_serializer(self.get_queryset(), many=True).data)

    @action(detail=False, methods=["post"], url_path="criar")
    def criar(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {"detail": "Agendamento de matrícula feito com sucesso!! Vá até a unidade selecionada para completar a sua matrícula."},
            status=status.HTTP_201_CREATED,
        )


class ContatoViewSet(viewsets.GenericViewSet):
    serializer_class = MensagemContatoSerializer

    @action(detail=False, methods=["post"], url_path="enviar")
    def enviar(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({"detail": "Mensagem enviada com sucesso."}, status=status.HTTP_201_CREATED)

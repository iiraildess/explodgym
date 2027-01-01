from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import AgendamentoViewSet, ContatoViewSet, UnidadeViewSet

router = DefaultRouter()
router.register("unidades", UnidadeViewSet, basename="unidade")
router.register("agendamentos", AgendamentoViewSet, basename="agendamento")
router.register("contato", ContatoViewSet, basename="contato")

urlpatterns = [path("", include(router.urls))]

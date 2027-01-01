from django.contrib import admin

from .models import AgendamentoMatricula, Horario, MensagemContato, Plano, Unidade


@admin.register(Unidade)
class UnidadeAdmin(admin.ModelAdmin):
    list_display = ("nome", "bairro", "cidade")
    prepopulated_fields = {"slug": ("nome",)}


admin.site.register(Horario)
admin.site.register(Plano)
admin.site.register(MensagemContato)


@admin.register(AgendamentoMatricula)
class AgendamentoMatriculaAdmin(admin.ModelAdmin):
    list_display = ("nome", "telefone", "unidade", "data_horario", "status", "criado_em")
    list_filter = ("status", "unidade")
    search_fields = ("nome", "telefone")

<script setup>
import { useParametrosStore } from '../stores/parametros'
import { useNotificacao } from '../composables/useNotificacao'
import { BaseCard, KpiCard, BaseButton, BaseInput, BaseAlert } from '../components/ui'

const parametros = useParametrosStore()
const { salvoAutomaticamente } = useNotificacao()

const salvarENotificar = () => {
  parametros.salvar()
  salvoAutomaticamente()
}

const resetarParametros = () => {
  if (confirm('Tem certeza que deseja restaurar todos os parâmetros para os valores padrão?')) {
    parametros.resetar()
    salvoAutomaticamente()
  }
}
</script>

<template>
  <div class="animate-fade-in">
    <BaseCard title="Parâmetros Base do Sistema" icon="⚙️">
      <template #actions>
        <BaseButton variant="secondary" size="sm" icon="🔄" @click="resetarParametros">
          Restaurar Padrão
        </BaseButton>
      </template>

      <BaseAlert variant="info" icon="ℹ️">
        Todos os valores são editáveis. As alterações são salvas automaticamente e refletem em todo o sistema.
      </BaseAlert>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <!-- Matéria Prima -->
        <KpiCard title="Matéria Prima (R$/st)" icon="💰">
          <template #content>
            <div class="space-y-3 mt-4">
              <BaseInput
                v-model.number="parametros.materiaPrima['6-14']"
                label="6 a 14 cm"
                type="number"
                step="0.01"
                @change="salvarENotificar"
              />
              <BaseInput
                v-model.number="parametros.materiaPrima['15-25']"
                label="15 a 25 cm"
                type="number"
                step="0.01"
                @change="salvarENotificar"
              />
              <BaseInput
                v-model.number="parametros.materiaPrima['26-35']"
                label="26 a 35 cm"
                type="number"
                step="0.01"
                @change="salvarENotificar"
              />
              <BaseInput
                v-model.number="parametros.materiaPrima['36-45']"
                label="36 a 45 cm"
                type="number"
                step="0.01"
                @change="salvarENotificar"
              />
            </div>
          </template>
        </KpiCard>

        <!-- Tratamento CCA -->
        <KpiCard title="Tratamento CCA (R$/st)" icon="🧪">
          <template #content>
            <div class="space-y-3 mt-4">
              <BaseInput
                v-model.number="parametros.tratamentoCCA.lenha"
                label="Lenha (resíduos e pontas)"
                type="number"
                step="0.01"
                @change="salvarENotificar"
              />
              <BaseInput
                v-model.number="parametros.tratamentoCCA['6-14']"
                label="6 a 14 cm (bitolas finas)"
                type="number"
                step="0.01"
                @change="salvarENotificar"
              />
              <BaseInput
                v-model.number="parametros.tratamentoCCA['15-25']"
                label="15 a 25 cm (bitolas médias)"
                type="number"
                step="0.01"
                @change="salvarENotificar"
              />
              <BaseInput
                v-model.number="parametros.tratamentoCCA['26-40']"
                label="26 a 40 cm (bitolas grossas)"
                type="number"
                step="0.01"
                @change="salvarENotificar"
              />
              <BaseInput
                v-model.number="parametros.tratamentoCCA['40-50']"
                label="40 a 50 cm (extra grossas)"
                type="number"
                step="0.01"
                @change="salvarENotificar"
              />
            </div>
          </template>
        </KpiCard>

        <!-- Fatores de Conversão -->
        <KpiCard title="Fatores de Conversão" icon="📏">
          <template #content>
            <div class="space-y-3 mt-4">
              <BaseInput
                v-model.number="parametros.fatorConversao.stParaM3"
                label="st → m³"
                type="number"
                step="0.01"
                @change="salvarENotificar"
              />
              <BaseInput
                :model-value="parametros.m3ParaSt"
                label="m³ → st (calculado)"
                type="number"
                readonly
              />
            </div>
          </template>
        </KpiCard>

        <!-- Densidades -->
        <KpiCard title="Densidades (Peso)" icon="⚖️">
          <template #content>
            <div class="space-y-3 mt-4">
              <BaseInput
                v-model.number="parametros.densidades.seca"
                label="Seca (kg/st)"
                type="number"
                step="1"
                @change="salvarENotificar"
              />
              <BaseInput
                v-model.number="parametros.densidades.verde"
                label="Verde (kg/m³)"
                type="number"
                step="1"
                @change="salvarENotificar"
              />
              <BaseInput
                v-model.number="parametros.densidades.murcha"
                label="Murcha (kg/m³)"
                type="number"
                step="1"
                @change="salvarENotificar"
              />
            </div>
          </template>
        </KpiCard>

        <!-- Dimensões -->
        <KpiCard title="Dimensões" icon="📐">
          <template #content>
            <div class="space-y-3 mt-4">
              <BaseInput
                v-model.number="parametros.comprimentoPadrao"
                label="Comprimento padrão (m)"
                type="number"
                step="0.1"
                @change="salvarENotificar"
              />

              <div class="mt-5 p-4 bg-accent/10 rounded-lg border-l-4 border-accent">
                <div class="text-xs text-text-muted mb-1">CÁLCULO DE CUSTO TOTAL</div>
                <div class="text-sm text-text">Custo/st = Matéria Prima + Tratamento CCA</div>
              </div>
            </div>
          </template>
        </KpiCard>
      </div>
    </BaseCard>
  </div>
</template>

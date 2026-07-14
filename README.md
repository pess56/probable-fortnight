# probable-fortnight

App para clientes de plano de saúde, construído com Expo (React Native), com:

- **Meu Plano**: dados fictícios de cobertura, carências e informações da carteirinha do cliente.
- **Buscar Médicos**: lista de médicos/especialistas da rede credenciada (dados mock), ordenada por distância a partir da geolocalização do usuário.

Roda como web app hoje e pode ser compilado para iOS/Android futuramente a partir da mesma base de código.

## Rodando localmente

```bash
npm install
npm run web      # navegador
npm run android  # emulador/dispositivo Android
npm run ios      # simulador iOS (requer macOS)
```

## Estrutura

- `src/types` — tipos de `Plan` e `Doctor`
- `src/data` — dados fictícios de plano e médicos credenciados
- `src/utils/distance.ts` — cálculo de distância (haversine)
- `src/screens` — telas `PlanScreen` e `DoctorFinderScreen`

Os dados de plano e da rede credenciada são fictícios e devem ser substituídos por uma fonte real (CRM/sistema interno) antes de qualquer uso em produção.

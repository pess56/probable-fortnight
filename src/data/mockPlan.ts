import { Plan } from '../types';

export const mockPlan: Plan = {
  titular: 'Maria da Silva',
  numeroCarteirinha: '0001 2345 6789 0123',
  tipoPlano: 'Premium Nacional',
  operadora: 'ASF Saúde',
  validade: '31/12/2026',
  coberturas: [
    { nome: 'Consultas médicas', incluido: true },
    { nome: 'Exames laboratoriais', incluido: true },
    { nome: 'Internação hospitalar', incluido: true },
    { nome: 'Cirurgias eletivas', incluido: true },
    { nome: 'Odontologia', incluido: false },
    { nome: 'Atendimento internacional', incluido: false },
  ],
  carencias: [
    { procedimento: 'Parto', diasRestantes: 45 },
    { procedimento: 'Cirurgias de alta complexidade', diasRestantes: 90 },
  ],
};

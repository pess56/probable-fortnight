export type Coverage = {
  nome: string;
  incluido: boolean;
};

export type Plan = {
  titular: string;
  numeroCarteirinha: string;
  tipoPlano: string;
  operadora: string;
  validade: string;
  coberturas: Coverage[];
  carencias: { procedimento: string; diasRestantes: number }[];
};

export type Doctor = {
  id: string;
  nome: string;
  especialidade: string;
  endereco: string;
  latitude: number;
  longitude: number;
  telefone: string;
};

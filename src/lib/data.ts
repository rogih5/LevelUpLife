export const attributes = [
    { name: "Força", value: 67, change: "+2 hoje" },
    { name: "Vitalidade", value: 82, change: "+5 hoje" },
    { name: "Carisma", value: 45, change: "+1 hoje" },
    { name: "Inteligência", value: 78, change: "+3 hoje" },
];

export const missionHistory = [
    { date: "13/10/2025", description: "Clareza Mental", status: "completed", exp: "+15 EXP" },
    { date: "12/10/2025", description: "Preparo Físico", status: "completed", exp: "+25 EXP" },
    { date: "11/10/2025", description: "Meditação", status: "failed", exp: "-10 EXP" },
    { date: "10/10/2025", description: "Leitura Focada", status: "completed", exp: "+20 EXP" },
];

export const weeklyAttributeData = [
  { day: "Seg", Força: 60 },
  { day: "Ter", Força: 62 },
  { day: "Qua", Força: 61 },
  { day: "Qui", Força: 64 },
  { day: "Sex", Força: 65 },
  { day: "Sáb", Força: 66 },
  { day: "Dom", Força: 67 },
];

export const successRateData = [
  { name: "Sucesso", value: 78, fill: "hsl(var(--accent))" },
  { name: "Falha", value: 22, fill: "hsl(var(--destructive))" },
];

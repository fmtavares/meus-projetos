/**
 * Chamada get_dados — por enquanto retorna dados mockados.
 * No próximo passo, substituímos por fetch() na API Python.
 */
export async function get_dados() {
  // Simula latência de rede
  await new Promise((resolve) => setTimeout(resolve, 400));

  return {
    projetos: [
      {
        id: 1,
        nome: "Portal interno",
        descricao: "Dashboard para acompanhamento de indicadores",
      },
      {
        id: 2,
        nome: "App mobile",
        descricao: "Aplicativo para clientes finais",
      },
    ],
  };
}

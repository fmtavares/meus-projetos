"""
API get_dados — esqueleto para buscar projetos no Supabase.

Próximo passo: configurar variáveis de ambiente e implementar a consulta.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Meus Projetos API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/get_dados")
def get_dados():
    """
    Retorna a lista de projetos cadastrados.

    TODO:
    - Conectar ao Supabase (supabase-py)
    - Ler tabela de projetos
    - Retornar JSON no formato: {"projetos": [...]}
    """
    return {
        "projetos": [
            {
                "id": 1,
                "nome": "Portal interno",
                "descricao": "Dashboard para acompanhamento de indicadores",
            },
            {
                "id": 2,
                "nome": "App mobile",
                "descricao": "Aplicativo para clientes finais",
            },
        ]
    }


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("get_dados:app", host="127.0.0.1", port=8000, reload=True)

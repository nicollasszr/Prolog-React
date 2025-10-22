import { rules } from "./rules";


declare global {
  interface Window {
    pl?: any;
  }
}

function startProlog() {
    const pl = window.pl;
    if (!pl) {
        console.log("Erro ao iniciar o prolog");
        return null;
    }
    console.log("Prolog Iniciado!");
    return pl;
}

function startSession() {
    const pl = startProlog();
    if (!pl) return null;

    const session = pl.create(1000);
    console.log("Sessão criada!");
    return session;
}

export function finishGame(list: string[]) {


    const session = startSession();
    if (!session) return;

    session.consult(rules, {
        success: () => {
            console.log("Consultou regras com sucesso!");

            const queryList = list.join(", ");
            const finalQuery = `animal(X), ${queryList}.`;

            console.log("Consulta Prolog final:", finalQuery);

            session.query(finalQuery, {
                success: () => {

                    const answerCallback = (answer: any) => {
                        if (answer === false) {
                            console.log("Nenhuma outra resposta.");
                            return;
                        }

                        const formatted = session.format_answer(answer);

                        const match = formatted.match(/X = (\w+)/);
                        if (match && match[1]) {
                            console.log("O animal escolhido é:", match[1]);
                        }

                        session.answer(answerCallback); 
                    };

                    session.answer(answerCallback);
                },
                fail: () => {
                    console.log("Nenhuma resposta: Não foi possível identificar um animal com essas características.");
                },
                error: (err: any) => console.error("Erro na consulta Prolog:", err)
            });
        },
        error: (err : any) => console.log("Erro ao consultar regras:", err)
    });
}

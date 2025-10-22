import { useState } from "react";
import { finishGame } from "../prolog/functions";
import { useCharacter } from "../CharacterContext";

function Questions(){

    const { setIsThinking } = useCharacter();

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState<string[]>([]);

    let questions = [
        { key: "ave", text: "O animal é uma ave?"},
        { key: "voa", text: "Ele voa?"},
        { key: "nada", text: "Ele nada?"},
        { key: "mamifero", text: "É mamífero?"},
        { key: "anda", text: "Ele anda?"},
        { key: "reptil", text: "É réptil?"},
        { key: "rasteja", text: "Ele rasteja?"},
        { key: "carnivoro", text: "É carnívoro?", isDieta: true},
        { key: "herbivoro", text: "É herbívoro?", isDieta: true}
    ];

    function makeAnswer() {
    const question = questions[currentQuestion];
    let fact: string;

    if (question.isDieta) {
        fact = `dieta(X, ${question.key})`;
    } else {
        fact = `${question.key}(X)`;
    }
    
        setAnswers([...answers, fact]);
    }

    function handleChange(){

        if (currentQuestion < questions.length - 1) {
            setCurrentQuestion(prev => prev + 1);
        } else {
            finishGame(answers);
            setIsThinking(false);
            
        }
    }

    

    return(

        <div>
            <h2>{questions[currentQuestion].text}</h2>
            <div>
                <button disabled={(currentQuestion < questions.length - 1)} onClick={() => {makeAnswer();handleChange()}}>
                    Sim
                </button>

                <button disabled={(currentQuestion < questions.length - 1)} onClick={() => {handleChange()}}>
                    Não
                </button>
            </div>
        </div>

    )

}

export default Questions;
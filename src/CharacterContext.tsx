import { createContext, useContext, useState, type ReactNode } from "react";

interface Context{
    isThinking: boolean,
    setIsThinking: Function
}

export const CharacterContext = createContext<Context | undefined>(undefined);

function CharacterProvider(children : { children : ReactNode}){

    const [isThinking, setIsThinking] = useState(true);

    return(

        <CharacterContext.Provider value={{isThinking, setIsThinking}}>
            {children.children}
        </CharacterContext.Provider>

    )

}

export const useCharacter = () =>{

    const context = useContext(CharacterContext);
    if (!context){throw new Error("TIpo indefinido")}
    return context;
}

export default CharacterProvider;
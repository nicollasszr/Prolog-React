function Character(props : {isThinking: boolean}){

    return(

        <div>
            {
                props.isThinking?
                <img src={"../src/assets/homer_pensando.png"}/>
                :
                <img src={"../src/assets/homer_adivinhando.png"}/>
            }
            <img />
        </div>

    )

}

export default Character;
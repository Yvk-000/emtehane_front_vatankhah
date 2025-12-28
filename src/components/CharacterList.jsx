import React from 'react'
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";

function CharacterList({characters , setSelectedCharacter}) {
  return (
    <section className="characters-list">
        {characters.map((character)=> { return <Character key={character.id} character={character} setSelectedCharacter = {setSelectedCharacter}/>}).slice(0,4)}
    </section>
  )
}

export default CharacterList

function Character({character , setSelectedCharacter})
{
    return (
        <div className="character">
        <div className="character-details">
            <div className="character-content">
            </div>
            <button 
            className="character-info"
            onClick={()=> setSelectedCharacter(character.id)}
            >
                <EyeIcon className="character-info_icon"/>
            </button>
        </div>
    </div>
    )
}
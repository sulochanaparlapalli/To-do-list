export default function RecipeCard({itemName,Time,Serving,Difficulty,Type,chefName,img}){
    return(
        <div className="recipe-container">
            <header className="recipe-header">
            <h2>{ itemName }</h2>
            <p>{ Time }</p>
            </header>
            <section className="recipe-details">
            <div className="DetailsMain">
                <p>{ Serving }</p>
                <p>{ Difficulty }</p>
                <p>{ Type }</p>
            </div>
            <img className="foodimg" 
            src={ img } alt=""/>
            </section> 
            <footer className="recipe-footer">
            <small>{ chefName }</small>
            </footer>
        </div>
    );
}
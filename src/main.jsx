
import { createRoot } from 'react-dom/client'
import RecipeCard from './Recipe';
// import RecipeCard from './Recipe'
// import './index.css'


const root = createRoot(document.getElementById('root'))


function Cards(){
    return (
     <>
        <header className='main'>RECIPE MENU CARD</header>

        <div className='menu'>
            <RecipeCard 
            itemName = "Masala Chai"
            Time = "Prep Time: 5 min | Cook Time : 10 min"
            Serving  = "Serves: 2 people"
            Difficulty = "Difficulty: Easy"
            Type="Type: Beverage"
            chefName = "SULOCHANA"
            img="https://tse2.mm.bing.net/th/id/OIP.TeMA2xXzHAQ79hlnIH3nUAHaE8?pid=Api&P=0&h=180"/>
            <RecipeCard 
            itemName="Filter Coffee"
            Time = "Prep Time: 10 min | Cook Time : 5 min"
            Serving  = "Serves: 4 people"
            Difficulty = "Difficulty: Moderate"
            Type="Type: Beverage"
            chefName = "ASHOK"
            img="https://tse2.mm.bing.net/th/id/OIP.l9BdqgKVGeDleJNkXnK4OgHaE8?pid=Api&P=0&h=180"/>
            <RecipeCard 
            itemName="Tea"
            Time = "Prep Time: 15 min | Cook Time : 10 min"
            Serving  = "Serves: 4 people"
            Difficulty = "Difficulty: Moderate"
            Type="Type: Beverage"
            chefName = "JAI"
            img="https://tse1.mm.bing.net/th/id/OIP.siZDs0UKbOHYkPwUnEHlkgHaFd?pid=Api&P=0&h=180"/>
            <RecipeCard 
            itemName="Dosa"
            Time = "Prep Time: 60 min | Cook Time : 15 min"
            Serving  = "Serves: 10 people"
            Difficulty = "Difficulty: Moderate"
            Type="Type: Breakfast"
            chefName = "MANISHA"
            img="https://tse2.mm.bing.net/th/id/OIP.YxyAH6K7XRC2p4z2VsRMqQHaFj?pid=Api&P=0&h=180"/>
            <RecipeCard 
            itemName="Idly Sambar"
            Time = "Prep Time: 40 min | Cook Time : 20 min"
            Serving  = "Serves: 5 people"
            Difficulty = "Difficulty: Moderate"
            Type="Type: Breakfast"
            chefName = "GAGAN"
            img="https://tse3.mm.bing.net/th/id/OIP.k2Ki24PPLk6xLHc91V5XsgHaE8?pid=Api&P=0&h=180"/>
            <RecipeCard 
            itemName="Chapati"
            Time = "Prep Time: 30 min | Cook Time : 10 min"
            Serving  = "Serves: 3 people"
            Difficulty = "Difficulty: Moderate"
            Type="Type: Dinner"
            chefName = "AKASH"
            img="https://tse3.mm.bing.net/th/id/OIP.-jEUpk_VtpfFJpGTyTa6oAHaHa?pid=Api&P=0&h=180"/>
            <RecipeCard 
            itemName="Biryani"
            Time = "Prep Time: 100 min | Cook Time : 50 min"
            Serving  = "Serves: 10 people"
            Difficulty = "Difficulty: Difficult"
            Type="Type: Dinner"
            chefName = "ARUN"
            img="https://www.shutterstock.com/image-photo/traditional-chicken-biryani-served-brass-600nw-2622739739.jpg"/>
        </div>
    </> 
    );
}


root.render(<Cards />);


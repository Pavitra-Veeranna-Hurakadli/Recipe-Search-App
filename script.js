const API_BASE = 'https://www.themealdb.com/api/json/v1/1/search.php?s=';

const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const resultsEl = document.getElementById('results');
const messageEl = document.getElementById('message');

function setMessage(text){
  messageEl.textContent = text;
}

function clearResults(){
  resultsEl.innerHTML = '';
}

function createCard(meal){
  const card = document.createElement('article');
  card.className = 'card';

  const img = document.createElement('img');
  img.src = meal.strMealThumb;
  img.alt = meal.strMeal;

  const meta = document.createElement('div');
  meta.className = 'meta';

  const title = document.createElement('h2');
  title.textContent = meal.strMeal;

  const info = document.createElement('div');
  info.className = 'meta-row';
  info.textContent = `${meal.strCategory || ''} • ${meal.strArea || ''}`;

  const ingredients = document.createElement('ul');
  ingredients.className = 'ingredients';
  
  for(let i=1;i<=20;i++){
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if(ingredient && ingredient.trim()){
      const li = document.createElement('li');
      li.textContent = `${measure ? measure.trim() : ''} ${ingredient.trim()}`.trim();
      ingredients.appendChild(li);
    }
  }

  const instr = document.createElement('div');
  instr.className = 'instructions';
  instr.textContent = meal.strInstructions || '';

  meta.appendChild(title);
  meta.appendChild(info);
  if(ingredients.children.length){
    const ingTitle = document.createElement('strong');
    ingTitle.textContent = 'Ingredients:';
    meta.appendChild(ingTitle);
    meta.appendChild(ingredients);
  }
  const instTitle = document.createElement('strong');
  instTitle.textContent = 'Instructions:';
  meta.appendChild(instTitle);
  meta.appendChild(instr);

  card.appendChild(img);
  card.appendChild(meta);

  return card;
}

async function searchMeals(query){
  try{
    setMessage('Searching...');
    clearResults();
    const res = await fetch(API_BASE + encodeURIComponent(query));
    if(!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    if(!data || !data.meals){
      setMessage('No recipes found. Try another dish name.');
      return;
    }
    setMessage(`Found ${data.meals.length} result(s)`);
    for(const meal of data.meals){
      const card = createCard(meal);
      resultsEl.appendChild(card);
    }
  }catch(err){
    console.error(err);
    setMessage('Error fetching recipes. Check console for details.');
  }
}

searchForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  const q = searchInput.value.trim();
  if(!q) return setMessage('Please enter a dish name.');
  searchMeals(q);
});

if(location.hash){
  const q = decodeURIComponent(location.hash.slice(1));
  if(q){
    searchInput.value = q;
    searchMeals(q);
  }
}

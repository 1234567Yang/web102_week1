import './App.css'
import Card from './components/Card';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Activities near NEU</h1>
      </header>

      <main className="card-list">
        <Card image="https://huntnewsnu.com/wp-content/uploads/2014/05/5592451981_a7d5efb92b_z.jpg" title="Snell library" genre="Study" infoUrl="https://library.northeastern.edu/" />
        <Card image="https://makerspaces.northeastern.edu/wp-content/uploads/2023/09/neu_4f21ft45x-567x567.jpg" title="Makerspace" genre="Study" infoUrl="https://makerspaces.northeastern.edu/" />
        <Card image="https://pref.northeastern.edu/files/2023/12/MicrosoftTeams-image-5-scaled-1.jpg" title="Curry Student Center" genre="Study" infoUrl="https://curry.sites.northeastern.edu/" />
        <Card image="https://pref.northeastern.edu/files/2023/12/DSC_0416-scaled-1.jpg" title="Law Library" genre="Study" infoUrl="https://law.northeastern.edu/library/" />
        <Card image="https://pref.northeastern.edu/files/2023/12/DSC_0364-scaled-1.jpg" title="300 Mass Ave" genre="Relax" infoUrl="https://studentengagement.northeastern.edu/300-mass-ave/" />
        <Card image="https://nuhuskies.com/images/2026/4/21/quads.png?width=1920&height=1080&mode=crop&scale=both&format=jpg&quality=80" title="Hockey" genre="Sports" infoUrl="https://nuhuskies.com/sports/mens-ice-hockey" />
        <Card image="https://admissions.northeastern.edu/wp-content/uploads/2021/06/sushi.jpeg" title="School Cafeteria" genre="Food" infoUrl="https://admissions.northeastern.edu/student-life/dining-on-campus/" />
        <Card image="https://pref.northeastern.edu/files/2023/12/MicrosoftTeams-image-11-1024x683-1.jpg" title="Churchill Hall" genre="Food" infoUrl="https://coe.northeastern.edu/venue/103-churchill/" />
        <Card image="https://apiv4.dineoncampus.com/uploads/images/0b11aee85bee8a7757680341cd5f4e80.png" title="Popeye" genre="Food" infoUrl="https://new.dineoncampus.com/public/locations/popeyes" />
        <Card image="https://its.northeastern.edu/files/2026/05/image-e1780083486606.png" title="Technology center" genre="Technology" infoUrl="https://its.northeastern.edu/" />
      </main>
    </div>
  )
}

export default App
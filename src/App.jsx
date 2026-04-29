import Header from "./components/Header";
import TabButton from "./components/TabButton";


function App() {
  return (
    <div>
      <Header />
      <main>
        <h2>Time to get started!</h2>

          <section id='examples'>
            <h2>Examples</h2>
            <menu>
              <TabButton>Example 1</TabButton>
              
            </menu>
          
        </section>
      </main>

      
    </div>
  );
}

export default App;

import './App.css';
import Title from './Title';
import Description  from './Description';
import Calculate from './Calculate';
import Product from './Product';


function App () { 
  return (
  <div>
    <h1>This is my app Component</h1>
  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
    Temporibus repellendus quod hic saepe vel quae natus impedit voluptatum facilis voluptatibus modi odit qui,
      ex repudiandae, quam architecto libero illum cum similique maiores veniam?
       Nam laboriosam natus delectus aspernatur quam.
        Rem earum vitae nostrum autem asperiores atque in quod architecto blanditiis,
         a nihil quidem labore facere ipsum distinctio modi cum,
          doloremque deleniti eius perferendis libero voluptatum aspernatur voluptatem?
           Accusamus modi optio quos deleniti quaerat quidem laudantium voluptates fugit dolore recusandae quis amet,
            vitae unde laborum pariatur quam nulla natus, voluptas ut ipsam perferendis repudiandae commodi vel. 
             Quidem qui quia reiciendis sed.</p>
    <Title />

<Description />
<Calculate />
    
    <Product />
     <Product />
      <Product />
  </div>
  );
}

export default App;

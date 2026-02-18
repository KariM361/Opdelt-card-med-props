import { Card } from './components/Cards/Card';

function App() {

const cardData = {
    title: "Mit seje card",
    textContent: "Dette er teksten inde i cardet",
    footerContent: "Footer info her"
  };

  return (
     <Card
      title={cardData.title}
      textContent={cardData.textContent}
      footerContent={cardData.footerContent}
    />
  );
}

export default App

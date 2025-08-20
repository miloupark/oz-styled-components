import styled from "styled-components";
import { contents } from "./assets/data/data";
import Content from "./components/Content";
import Header from "./components/Header";
import { flexWrap } from "./styles/mixins";

function App() {
  return (
    <>
      <main>
        <Header />
        <Section>
          {contents.map((el) => (
            <Content key={el.id} content={el} />
          ))}
        </Section>
      </main>
    </>
  );
}

export default App;

const Section = styled.section`
  ${flexWrap};
  padding: 20px 40px;
  gap: 20px;
`;

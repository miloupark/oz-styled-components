import styled from "styled-components";
import { flexColumn, thumbnail, txtDesc, txtStatus, txtTitle } from "../styles/mixins";

export default function Content({ content }) {
  const { img, title, subtitle } = content;

  return (
    <ContentContainer>
      <Thumbnail src={img} alt={title} />
      <ContentStatus>모집중</ContentStatus>
      <ContentTitle>{title}</ContentTitle>
      <ContentDesc>{subtitle}</ContentDesc>
    </ContentContainer>
  );
}

const ContentContainer = styled.div`
  ${flexColumn};
  gap: 5px;
  color: ${({ theme }) => theme.colors.white};
`;

const Thumbnail = styled.img`
  ${thumbnail}
`;

const ContentStatus = styled.span`
  ${txtStatus}
`;

const ContentTitle = styled.div`
  ${txtTitle}
`;

const ContentDesc = styled.p`
  ${txtDesc}
`;

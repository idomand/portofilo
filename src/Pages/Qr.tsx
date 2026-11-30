import styled from "styled-components";
import { Header2, Header3, Text } from "../Components/common/Text";
import { MainWrapper, Section } from "../Components/common/Container";
import qrLinks from "../assets/QR_links.png";
import qrContact from "../assets/QR_contact.png";

type QrItem = {
  id: string;
  title: string;
  description: string;
  image: string;
};

const qrCodes: QrItem[] = [
  {
    id: "website",
    title: "My Website",
    description: "Scan to open my portfolio website on your phone.",
    image: qrLinks,
  },
  {
    id: "contact",
    title: "My Contact Info",
    description: "Scan to save my contact details straight to your phone.",
    image: qrContact,
  },
];

export default function Qr() {
  return (
    <MainWrapper>
      <QrSection>
        <Header2>Scan to connect</Header2>
        <QrGrid>
          {qrCodes.map((item) => (
            <QrCard key={item.id}>
              <Header3>{item.title}</Header3>
              <QrImage src={item.image} alt={`QR code: ${item.title}`} />
              <QrText>{item.description}</QrText>
            </QrCard>
          ))}
        </QrGrid>
      </QrSection>
    </MainWrapper>
  );
}

const QrSection = styled(Section)`
  margin-top: 3rem;
`;

const QrGrid = styled.div`
  display: flex;
  gap: 24px;

  @media (${({ theme }) => theme.devices.break1}) {
    flex-direction: column;
  }
`;

const QrCard = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 24px;
  background-color: ${({ theme }) => theme.white};
  border: 1.3px solid ${({ theme }) => theme.Grey};
  border-radius: ${({ theme }) => theme.borderRadius};
`;

const QrImage = styled.img`
  width: 100%;
  max-width: 280px;
  aspect-ratio: 1;
  object-fit: contain;
`;

const QrText = styled(Text)`
  margin: 0;
  text-align: center;
`;

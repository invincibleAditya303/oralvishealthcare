import { CompanyDescription, CompanyTitle, HealthcareImage, HomeBgContainer, HomeContainer, WelcomeHeading } from "./styledComponents"

const Home = () => (
    <HomeBgContainer>
        <HomeContainer>
            <WelcomeHeading>
                Welcome to <CompanyTitle> Oralvis Healthcare </CompanyTitle>
            </WelcomeHeading>
            <HealthcareImage src="https://res.cloudinary.com/dtrjr55q7/image/upload/v1756811470/team-healthcare-experts-examining-xray-image-medical-clinic_yzezii.jpg" />
            <CompanyDescription>We give the best HealthCare Support</CompanyDescription>
        </HomeContainer>
    </HomeBgContainer>
)

export default Home
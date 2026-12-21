import Heading from "../ui/Heading";
import Row from "../ui/Row";

function Dashboard() {
  return (
    <Row type="vertical">
      <Row>
        <Heading as="h1">Dashboard</Heading>
        <p>TEST</p>
      </Row>
      <Row type="vertical">
        <p>TEST</p>
        <p>TEST</p>
      </Row>
    </Row>
  );
}

export default Dashboard;

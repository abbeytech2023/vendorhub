import { useRealEstateAgents } from "../hooks/useRealEstateAgents";
import { Link } from "react-router-dom";
import MenuGrid from "./MenuGrid";

export default function RealEstateAgentList() {
  const { agents = [], isPending, error: agentsError } = useRealEstateAgents();

  return (
    <div>
      <MenuGrid providers={agents} type="estate_agent" />
    </div>
  );
}

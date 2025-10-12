import RagCard from '@/components/RagCard';

interface RagRecommendationsProps {
  data: object | undefined;
}

const RagRecommendations: React.FC<RagRecommendationsProps> = ({ data }) => (
  <div className="flex w-full flex-col items-center gap-3">
    {/* map here */}
    <RagCard />
  </div>
);

export default RagRecommendations;

import CardGameScreen from '@/components/CardGameScreen';
import { wouldYouRatherCards } from '@/constants/Cards';

export default function WouldYouRather() {
  return (
    <CardGameScreen
      title="Would You Rather"
      promptSuffix="would you rather"
      cards={wouldYouRatherCards}
    />
  );
}
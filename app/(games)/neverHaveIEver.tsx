import CardGameScreen from '@/components/CardGameScreen';
import { neverHaveIEverCards } from '@/constants/Cards';

export default function NeverHaveIEver() {
  return (
    <CardGameScreen
      title="Never Have I Ever"
      promptSuffix="have you ever"
      cards={neverHaveIEverCards}
    />
  );
}
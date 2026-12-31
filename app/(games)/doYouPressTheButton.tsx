import CardGameScreen from '@/components/CardGameScreen';
import { doYouPressTheButtonCards } from '@/constants/Cards';

export default function DoYouPressTheButton() {
  return (
    <CardGameScreen
      title="Do You Press The Button?"
      promptSuffix="if you press the button"
      cards={doYouPressTheButtonCards}
    />
  );
}
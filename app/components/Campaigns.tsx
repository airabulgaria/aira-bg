import {useTranslation} from '@cloudcart/nitrogen';
import {KeptLink} from '@cloudcart/nitrogen-react';

export const departments = [
  ['Парфюми', 'parfyumi-1'],
  ['Козметика', 'kozmetika'],
  ['Дом', 'dom'],
  ['Здраве и фитнес', 'otslabvane-i-fitnes'],
  ['Кафе и напитки', 'hrani-i-napitki'],
] as const;

const campaigns = [
  ['khalis', 'Арабски парфюми', 'Открий колекцията на Khalis', 'arabski-parfyumi'],
  ['women', 'Дамски аромати', 'Цветни композиции', 'damski'],
  ['men', 'Мъжки аромати', 'Дървесни ухания', 'majki'],
  ['face', 'Грижа за лицето', 'Ежедневни ритуали', 'lice'],
  ['home', 'За дома', 'Свещи и аромати', 'dom'],
] as const;

export function Campaigns() {
  const {t} = useTranslation();
  return (
    <section className="aira-campaigns" aria-label={t('aira.collections')}>
      {campaigns.map(([image, title, description, category], index) => {
        const Heading = index === 0 ? 'h1' : 'h2';
        return (
          <KeptLink key={image} to={'/category/' + category} className={'aira-campaign ' + image}>
            <img src={'/campaign/' + image + '.jpg'} alt="" fetchPriority={index === 0 ? 'high' : 'auto'} />
            <div>
              <Heading>{title}</Heading>
              <p>{description}</p>
              {index === 0 && <span>{t('aira.browse')}</span>}
            </div>
          </KeptLink>
        );
      })}
    </section>
  );
}

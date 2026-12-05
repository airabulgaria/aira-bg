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
  ['women', 'Дамски аромати', 'Цветни композиции', 'damski'],
  ['men', 'Мъжки аромати', 'Дървесни ухания', 'majki'],
  ['face', 'Грижа за лицето', 'Ежедневни ритуали', 'lice'],
  ['home', 'За дома', 'Свещи и аромати', 'dom'],
] as const;

export function Campaigns() {
  const {t} = useTranslation();
  return (
    <section className="aira-campaigns" aria-label={t('aira.collections')}>
      <KeptLink className="aira-campaign coffee" to="/product/for-x5-kafe-za-otslabvane-30br">
        <h1 className="sr-only">{t('aira.coffee')}</h1>
        <picture>
          <source media="(max-width: 990px)" srcSet="https://cdncloudcart.com/48555/files/image/kafe.png" />
          <img
            src="https://cdncloudcart.com/48555/files/image/banner-coffee-for-x5-light.png"
            alt=""
            fetchPriority="high"
          />
        </picture>
      </KeptLink>
      {campaigns.map(([image, title, description, category]) => {
        return (
          <KeptLink key={image} to={'/category/' + category} className={'aira-campaign ' + image}>
            <img src={'/campaign/' + image + '.jpg'} alt="" />
            <div>
              <h2>{title}</h2>
              <p>{description}</p>
            </div>
          </KeptLink>
        );
      })}
    </section>
  );
}

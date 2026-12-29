import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { countryPages, type CountryPage } from '@/lib/seo';
import { getMarketGuide } from '@/lib/countryMarketSeo';

type Props = { country: CountryPage; topic?: { slug: string; name: string } };

export default function CountryMarketGuide({ country, topic }: Props) {
  const guide = getMarketGuide(country, topic?.slug);
  return (
    <Card className="rounded-2xl border-border bg-background shadow-sm">
      <CardHeader>
        <CardTitle className="text-2xl">{topic ? `Planning ${topic.name} in ${country.country}` : `Fencing Procurement in ${country.country}`}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5 leading-relaxed text-muted-foreground">
        <p>{guide.overview}</p>
        {guide.advice && <div><h3 className="mb-2 text-lg font-bold text-foreground">What to specify before ordering</h3><p>{guide.advice}</p></div>}
        {guide.check && <div><h3 className="mb-2 text-lg font-bold text-foreground">Site and project considerations</h3><p>{guide.check}</p></div>}
        <div><h3 className="mb-2 text-lg font-bold text-foreground">Delivery and quotation scope</h3><p>{guide.logistics}</p></div>
        <div>
          <h3 className="mb-3 text-lg font-bold text-foreground">{topic ? 'Compare this solution in other markets' : 'Other SRK Fence markets'}</h3>
          <ul className="grid gap-2 sm:grid-cols-2">
            {countryPages.filter(item => item.slug !== country.slug).map(item => (
              <li key={item.slug}><Link className="font-semibold text-primary underline-offset-4 hover:underline" href={`/countries/${item.slug}${topic ? '/' + topic.slug : ''}`}>{topic ? `${topic.name} in ${item.country}` : `Fencing in ${item.country}`}</Link></li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}

export default function BrandIcon({ name }: { name: string }) {
  return <img src={`/icons/${name}.svg`} alt="" width={20} height={20} />;
}

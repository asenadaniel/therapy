import Link from "next/link";
import Placeholder from "@/components/Placeholder";
export default function ServiceCard({ item, index = 0 }) { return <article className="service-card"><Placeholder label={`${item.image} image placeholder`} /><div className="service-card-copy"><span className="card-index">0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p><Link className="text-link" href={item.href}>Explore service <span>↗</span></Link></div></article>; }

import {
  banners,
  categorias,
  comercios,
  ofertas,
  publicidad,
  type Banner,
  type BannerPublicidadComercio,
  type Categoria,
  type Comercio,
  type Oferta,
} from "../data/mock-data";

// Esta capa existe para que, el día de mañana, sustituyas el mock-data
// por llamadas reales (fetch/API) sin tener que tocar los componentes.\



export function getBannerPublicidad(): BannerPublicidadComercio[] {
  return publicidad;
}

export function getCategorias(): Categoria[] {
  return categorias;
}

export function getComercios(): Comercio[] {
  return comercios;
}

export function getComercioBySlug(slug: string): Comercio | undefined {
  return comercios.find((comercio) => comercio.slug === slug);
}

export function getComerciosDestacados(): Comercio[] {
  return comercios.filter((comercio) => comercio.destacado);
}

export function getComerciosPorCategoria(categoriaSlug: string): Comercio[] {
  return comercios.filter((comercio) => comercio.categoriaSlug === categoriaSlug);
}

export function getOfertas(): Oferta[] {
  return ofertas;
}

export function getOfertaBySlug(slug: string): Oferta | undefined {
  return ofertas.find((oferta) => oferta.slug === slug);
}

export function getOfertasPorComercio(comercioSlug: string): Oferta[] {
  return ofertas.filter((oferta) => oferta.comercioSlug === comercioSlug);
}

export function getBanners(): Banner[] {
  return banners;
}

export function getCategoriaBySlug(slug: string): Categoria | undefined {
  return categorias.find((categoria) => categoria.slug === slug);
}

/** Primero otras ofertas del mismo comercio; si no alcanzan, de otros comercios. */
export function getOfertasRelacionadas(oferta: Oferta, limite = 4): Oferta[] {
  const delComercio = ofertas.filter((o) => o.comercioSlug === oferta.comercioSlug && o.slug !== oferta.slug);
  const deOtros = ofertas.filter((o) => o.comercioSlug !== oferta.comercioSlug);
  return [...delComercio, ...deOtros].slice(0, limite);
}

// T é uma generic
// o valor pode ser qualquer tipo 
function simpleState<T>(initial: T) : [() => T, (v: T) => void] {
  let value: T = initial;
  return [
    () => value,
    (v: T) => {
      value = v;
    }
  ]
}

//  s1Getter -> uma função que retorna o valor atual
//  s1Setter -> uma função que muda o valor
const [st1Getter, st1Setter] = simpleState(10)
console.log(st1Getter());
st1Setter(62);
console.log(st1Getter());

const [st2Getter, st2Setter] = simpleState<string | null>(null);
console.log(st2Getter());
st2Setter("hello");
console.log(st2Getter());

// Interface é um molde ou um contrato que define o que um objeto deve ser
interface Rank<RankItem> {
  item: RankItem;
  rank: number;
}

// RankerItem é um generic
function ranker<RankItem>(
  items: RankItem[], 
  rank: (v: RankItem) => number
): RankItem[] {
 
  const ranks: Rank<RankItem>[] = items.map((item) => ({
    item,
    rank: rank(item),
  }) )

  ranks.sort((a, b) => a.rank - b.rank);
 
  return ranks.map((rank) => rank.item);
}

interface Pokemon {
  name: string;
  hp: number;
}

const pokemon: Pokemon[] = [
  {
    name: "Bulbasaur",
    hp: 20,
  },
  {
    name: "Charizard",
    hp: 60,
  },
  {
    name: "Squirtle",
    hp: 30,
  },
]

console.log(ranker(pokemon, (pokemon) => pokemon.hp));
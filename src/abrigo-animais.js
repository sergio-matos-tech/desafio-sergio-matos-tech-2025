

const DADOS_ANIMAIS = new Map([
  ['Rex',   { nome: 'Rex', tipo: 'cão',    brinquedos: ['RATO', 'BOLA'] }],
  ['Mimi', { nome: 'Mimi', tipo: 'gato',   brinquedos: ['BOLA', 'LASER'] }],
  ['Fofo', { nome: 'Fofo', tipo: 'gato',   brinquedos: ['BOLA', 'RATO', 'LASER'] }],
  ['Zero', { nome: 'Zero', tipo: 'gato',   brinquedos: ['RATO', 'BOLA'] }],
  ['Bola',  { nome: 'Bola', tipo: 'cão',    brinquedos: ['CAIXA', 'NOVELO'] }],
  ['Bebe',  { nome: 'Bebe', tipo: 'cão',    brinquedos: ['LASER', 'RATO', 'BOLA'] }],
  ['Loco', { nome: 'Loco', tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }],
]);

const BRINQUEDOS_VALIDOS = new Set([
  'RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE'
]);

const LIMITE_ADOCOES_POR_PESSOA = 3;

class AbrigoAnimais {
  constructor() {
    this.animais = DADOS_ANIMAIS;
    this.brinquedosValidos = BRINQUEDOS_VALIDOS;
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, animaisDesejadosStr) {
    const { animais, pessoa1, pessoa2, erro } = this._parseAndValidateInputs(
      animaisDesejadosStr, brinquedosPessoa1, brinquedosPessoa2
    );

    if (erro) return { erro };

    const adocoes = { pessoa1: [], pessoa2: [] };
    const resultados = [];
    const animaisComuns = animais.filter(nome => nome !== 'Loco');
    
    animaisComuns.sort();

    for (const nomeAnimal of animaisComuns) {
      const aptoPessoa1 = adocoes.pessoa1.length < LIMITE_ADOCOES_POR_PESSOA && this._pessoaEhAptaParaAnimal(pessoa1, nomeAnimal);
      const aptoPessoa2 = adocoes.pessoa2.length < LIMITE_ADOCOES_POR_PESSOA && this._pessoaEhAptaParaAnimal(pessoa2, nomeAnimal);

      if (aptoPessoa1 && !aptoPessoa2) {
        adocoes.pessoa1.push(nomeAnimal);
      } else if (!aptoPessoa1 && aptoPessoa2) {
        adocoes.pessoa2.push(nomeAnimal);
      } else {
        resultados.push(`${nomeAnimal} - abrigo`);
      }
    }
    
    if (animais.includes('Loco')) {
      const aptoPessoa1 = adocoes.pessoa1.length < LIMITE_ADOCOES_POR_PESSOA && this._pessoaEhAptaParaAnimal(pessoa1, 'Loco') && adocoes.pessoa1.length > 0;
      const aptoPessoa2 = adocoes.pessoa2.length < LIMITE_ADOCOES_POR_PESSOA && this._pessoaEhAptaParaAnimal(pessoa2, 'Loco') && adocoes.pessoa2.length > 0;

      if (aptoPessoa1 && !aptoPessoa2) {
        adocoes.pessoa1.push('Loco');
      } else if (!aptoPessoa1 && aptoPessoa2) {
        adocoes.pessoa2.push('Loco');
      } else {
        resultados.push('Loco - abrigo');
      }
    }

    adocoes.pessoa1.forEach(animal => resultados.push(`${animal} - pessoa 1`));
    adocoes.pessoa2.forEach(animal => resultados.push(`${animal} - pessoa 2`));
    resultados.sort((a, b) => a.localeCompare(b));

    return { lista: resultados };
  }

  _parseAndValidateInputs(animaisStr, p1Str, p2Str) {
    const animais = animaisStr.split(',').map(s => s.trim()).filter(Boolean);
    const pessoa1 = p1Str.split(',').map(s => s.trim()).filter(Boolean);
    const pessoa2 = p2Str.split(',').map(s => s.trim()).filter(Boolean);

    const animaisUnicos = new Set(animais);
    if (animaisUnicos.size !== animais.length) return { erro: 'Animal inválido' };
    for (const animal of animais) {
      if (!this.animais.has(animal)) return { erro: 'Animal inválido' };
    }
    
    const todosBrinquedos = [...pessoa1, ...pessoa2];
    const brinquedosUnicosP1 = new Set(pessoa1);
    const brinquedosUnicosP2 = new Set(pessoa2);
    if (brinquedosUnicosP1.size !== pessoa1.length || brinquedosUnicosP2.size !== pessoa2.length) {
        return { erro: 'Brinquedo inválido' };
    }
    for (const brinquedo of todosBrinquedos) {
        if(!this.brinquedosValidos.has(brinquedo)) return { erro: 'Brinquedo inválido' };
    }

    return { animais, pessoa1, pessoa2 };
  }

  _pessoaEhAptaParaAnimal(brinquedosPessoa, nomeAnimal) {
    const dadosAnimal = this.animais.get(nomeAnimal);
    const { tipo, brinquedos: brinquedosAnimal } = dadosAnimal;

    if (tipo === 'jabuti') {
      return brinquedosAnimal.every(b => brinquedosPessoa.includes(b));
    }

    let indiceAnimal = 0;
    for (const brinquedoPessoa of brinquedosPessoa) {
      if (brinquedoPessoa === brinquedosAnimal[indiceAnimal]) {
        indiceAnimal++;
      }
      if (indiceAnimal === brinquedosAnimal.length) {
        return true;
      }
    }
    return false;
  }
}

export { AbrigoAnimais as AbrigoAnimais };
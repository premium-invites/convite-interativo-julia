/* ===========================================================================
   PREMIUM INVITES STUDIO — CONFIG.JS MESTRE v1.8.3 — EDITOR + PREVIEW + RSVP SUPABASE
   PARA NOVO CLIENTE: edite SOMENTE este config.js e substitua as artes.
   NÃO precisa editar o index.html e NÃO coloque nome do repositório aqui.

   Passos rápidos:
   1) Dados, links e WhatsApp.
   2) Ativar/desativar telas em funcionalidades.
   3) Trocar os arquivos da pasta assets/ (mesmos nomes).
   4) Se os botões já estiverem desenhados na arte, use estilo "invisivel".
   5) Para ajustar POSIÇÕES e APARÊNCIA, abra o site com ?editor=1.
   6) No editor, use "Somente área de clique" para botões já desenhados na arte.
   7) Copie os dois blocos (hotspots e aparenciaBotoes) gerados pelo editor.
   8) WhatsApp: troque assets/preview-whatsapp.jpg (JPEG 1200x630).
      Publicando por GitHub Pages (Deploy from a branch), as tags são geradas pelo Jekyll.
      O endereço do repositório é detectado automaticamente; não edite o index.html.
   =========================================================================== */
window.CONFIG = {
  // 1. IDENTIDADE DO EVENTO
  nome: "Júlia",
  idade: "XV",
  dataEvento: "2027-02-13T16:00:00-03:00", // ISO com fuso do local do evento
  local: "Sítio Vô Alfredo",

  // 2. CONTATOS E LINKS (substituir os exemplos, não reutilizar dados de clientes)
  whatsapp: {
    numero: "5535992482767", // DDI + DDD + número, somente dígitos
    mensagem: "Olá, gostaria de confirmar minha presença no aniversário da Júlia.",
    mensagemRecusa: "Olá! Agradeço pelo convite, mas infelizmente não poderei comparecer ao aniversário da Júlia."
  },
  mapa: "https://www.google.com/maps?q=-22.8466407,-46.2975803&z=17&hl=pt-BR", // link fornecido pela cliente
  contatoStudio: {
    numero: "5588988692212", // WhatsApp do estúdio para o pop-up Info
    mensagem: "Olá, vim pelo convite da Júlia e gostaria de conhecer os convites da Premium Invites."
  },
  album: {
    ativo: false, // true APENAS quando o álbum tiver sido contratado
    link: "album/" // caminho relativo: funciona em qualquer repositório GitHub Pages
  },

  // 3. RSVP: alterne sem editar o index.html
  // false = confirmação tradicional por WhatsApp; true = formulário e lista Supabase.
  // Os dados do banco e a autorização da cliente são configurados separadamente
  // no Supabase (consulte INSTRUCOES-DE-USO.md (fora do site)).
  // Navegação v1.8.2: opções independentes, sem alterar RSVP ou álbum.
  navegacao: {
    abrirLinksNaMesmaAba: true,
    pausarMusicaEmSegundoPlano: true,
    retomarMusicaAoVoltar: true,
    preservarEstadoDoConvite: true,
    repetirAnimacaoAoVoltar: false
  },

  confirmacao: {
    usarListaSupabase: false,  // TROQUE APENAS ESTE true/false PARA ALTERNAR O MODO
    eventoId: "cliente-exemplo-2027",  // deve corresponder a rsvp_eventos.evento_id
    supabaseUrl: "https://fzmwqtfcjxqmblraoxoc.supabase.co",  // MESMO PROJETO do Premium Invites
    supabasePublishableKey: "sb_publishable_jahCYyiTSKOCXw9vhEwfkA_oizjGWw5", // publicável; nunca chave secreta
    funcao: "rsvp-v18",             // nome da Edge Function publicada no Supabase
    painel: "painel-confirmacoes.html", // acesso direto via link secreto gerado em SQL 04
    reconhecerNavegador: true, // FIXO nesta versão: token local por navegador/evento
    bloquearNovoCadastro: true, // FIXO nesta versão: bloqueio de novo nome
    permitirAlterarResposta: true,
    permitirEditarNome: false, // FIXO nesta versão: nome imutável após confirmação
    permitirAcompanhantes: true,
    coletarFaixaEtaria: true, // premium: deve coincidir com SQL; false + funcao rsvp para legado
    semLimiteAcompanhantes: false, // true = livre; false = usar maxAcompanhantes (0–20)
    maxAcompanhantes: 3,       // adicionais ao titular; 0 a 20, replicar no SQL
    exigirNomeAcompanhantes: true,
    exigirParentescoAcompanhantes: true
  },

  // E-MAIL: no arquivo 02-CONFIGURAR-NO-SUPABASE/03-configurar-notificacoes-email.sql,
  // edite v_ativo := true/false e o destinatario. Isso NÃO vai no config.js público.

  // 4. ATIVAR OU DESATIVAR FUNÇÕES
  // INFO é SEMPRE ATIVO por padrão e não precisa estar aqui.
  funcionalidades: {
    carta: true,
    video: false,       // requer assets/video.mp4
    musica: false,      // requer assets/musica.m4a ou MP3 real (ver INSTRUCOES-DE-USO.md)
    confirmar: true,
    localizacao: true,
    manual: true,
    dresscode: true,
    presentes: true,
    contagem: false,
    pix: true
  },

  // 5. ARQUIVOS DAS ARTES (troque-os preservando os nomes para facilitar)
  artes: {
    carta: "assets/carta.webp",
    principal: "assets/principal.webp",
    manual: "assets/manual.webp",
    dresscode: "assets/dresscode.webp",
    presentes: "assets/presentes.webp",
    info: "assets/info.webp",
    confirmacao: "assets/confirmacao.webp",
    localizacao: "assets/localizacao.webp",
    // IMPORTANTE iPhone: o formato do arquivo deve corresponder à extensão.
    // Padrão recomendado: AAC-LC em contêiner M4A. MP3 real também funciona.
    // NUNCA renomear um M4A para .mp3 nem o contrário sem verificar o formato.
    musica: "assets/musica.mp3", // use MP3 verdadeiro, nunca M4A renomeado
    video: "assets/video.mp4",
    previewWhatsApp: "assets/preview-whatsapp.jpg" // arquivo para compartilhar como imagem
  },

  // PRÉVIA DO WHATSAPP: o Jekyll do GitHub Pages prepara as metatags
  // no HTML publicado, sem Actions ou configurações extras por cliente.
  // Nome técnico da imagem: assets/preview-whatsapp.jpg (1200x630 JPEG).
  // O título da prévia usa o NOME DO REPOSITÓRIO e a descrição é padronizada.
  // Nome, WhatsApp e links do convite continuam neste config.js.

  // 6. APARÊNCIA — APENAS CORES E EFEITOS, ARTES SÃO LIVRES
  tema: {
    corFundo: "#07536D",
    corDestaque: "#D4AF37",
    corTexto: "#ffffff",
    vidro: "rgba(255,255,255,.17)",
    bordaVidro: "rgba(255,255,255,.55)"
  },
  principal: {
    // "invisivel" = áreas clicáveis sobre botões desenhados na própria arte.
    // "glass" = mostra botões Liquid Glass gerados pelo index.html.
    estiloBotoes: "invisivel", // padrão do MASTER: botões já desenhados na arte
    // "automatico" organiza 3, 4 ou 5 botões; "manual" usa posições abaixo.
    layout: "manual", // obrigatório para posições arrastadas no ?editor=1
    mostrarRotulos: true,
    tamanhoGlass: 23, // % de largura; sempre quadrado visual
    topoGlass: 61,    // % de altura onde começa o grupo de botões
    infoEstilo: "invisivel" // botão i continua CLICÁVEL, mas só a arte é visível
  },

  // 7. CONTAGEM REGRESSIVA
  contagem: {
    textoFinal: "A festa começou!",
    corTexto: "#ffffff"
  },

  // 8. PIX (botão em tela de presentes ou na página principal)
  pix: {
    chave: "51042379823", // chave informada pela cliente
    tela: "presentes", // "presentes" ou "principal"
    texto: "Copiar chave Pix"
  },

  // 9. MÚSICA E VÍDEO
  midia: {
    volume: 0.5,
    videoMudo: true,  // recomendado: a trilha é a música acima, não o áudio do vídeo
    mostrarPularVideo: true
  },

  // 10. ÁREAS CLICÁVEIS - PORCENTAGEM DE 0 a 100 DA ARTE 9:16
  // Com layout automático, as posições principais são geradas conforme as
  // funcionalidades ativas. Com layout manual, vale o que está abaixo.
  // O editor ?editor=1 permite ARRASTAR e REDIMENSIONAR, depois COPIAR O CÓDIGO.
  // Nenhuma destas posições precisa ser alterada para os botões Glass automáticos.
  hotspots: {
    confirm: {left:6.34,top:51.78,width:28.29,height:15.07},
    map: {left:35.61,top:51.78,width:28.29,height:15.07},
    gift: {left:65.37,top:51.78,width:28.29,height:15.07},
    dress: {left:19.51,top:66.85,width:28.29,height:15.34},
    manual: {left:50.73,top:66.85,width:28.29,height:15.34},
    album: {left:38,top:80,width:24,height:13.5},
    info: {left:42.93,top:82.3,width:13.66,height:6.74},
    pix: {left:17.07,top:66.3,width:69.76,height:6.58},
    voltarManual: {left:20.49,top:80.55,width:59.02,height:8.22},
    voltarDress: {left:21.95,top:83.29,width:56.1,height:7.12},
    voltarPresentes: {left:20.0,top:76.71,width:60.98,height:8.49},
    contatoInfo: {left:35.4,top:63.56,width:55.47,height:10.96},
    fecharInfo: {left:87.96,top:1.1,width:10.22,height:7.4},
    confirmarSim: {left:10.73,top:55.07,width:36.59,height:20.0},
    confirmarNao: {left:50.24,top:55.07,width:37.07,height:20.0},
    voltarConfirmacao: {left:24.88,top:76.71,width:50.24,height:7.12},
    abrirMapa: {left:12.68,top:65.21,width:74.63,height:9.59},
    voltarLocalizacao: {left:19.02,top:77.53,width:61.46,height:8.22},
    contador: {left:20,top:46,width:60,height:9}
  },

  // 11. COMO APARECEM BOTÕES DENTRO DAS ARTES (Voltar/Pix/Contato)
  // Se a arte já tiver "Voltar" desenhado, deixe falso.
  botoesNasArtes: {
    mostrarVoltar: false,
    mostrarPix: false,
    mostrarContatoInfo: false,
    mostrarFecharInfo: false
  },

  // 12. VISUAL INDIVIDUAL DE CADA BOTÃO (NÃO DESATIVA O CLIQUE)
  // "invisivel" = área clicável transparente sobre o botão pintado na arte.
  // "glass" = o navegador desenha o botão com efeito Liquid Glass.
  // "utilitario" = botão simples visível (bom para "Voltar" e "Copiar Pix").
  // Você pode alterar cada valor AQUI ou pelo editor ?editor=1.
  aparenciaBotoes: {
    confirm: "invisivel",
    map: "invisivel",
    gift: "invisivel",
    dress: "invisivel",
    manual: "invisivel",
    album: "invisivel",
    info: "invisivel",      // Sempre clicável
    pix: "invisivel",
    voltarManual: "invisivel",
    voltarDress: "invisivel",
    voltarPresentes: "invisivel",
    contatoInfo: "invisivel",
    confirmarSim: "invisivel",
    confirmarNao: "invisivel",
    voltarConfirmacao: "invisivel",
    abrirMapa: "invisivel",
    voltarLocalizacao: "invisivel",
    fecharInfo: "invisivel"
  },

  // 13. TEXTOS
  textos: {
    abrir: "Toque para abrir",
    confirmar: "Confirmar presença",
    localizacao: "Localização",
    manual: "Manual do convidado",
    dresscode: "Dress code",
    presentes: "Presentes",
    album: "Álbum digital",
    info: "Informações",
    voltar: "Voltar",
    pularVideo: "Pular vídeo"
  }
};

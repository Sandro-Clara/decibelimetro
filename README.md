# 📊 Decibelímetro IoT: Monitoramento e Extração de Dados com micro:bit

Um produto IoT desenvolvido para captar, monitorar e analisar os níveis de ruído em ambientes de aprendizagem e laboratórios, estruturando dados em tempo real para tomada de decisão.

## 🎯 Visão de Produto: O Problema e a Solução

**O Problema:** 
Ambientes colaborativos, como Laboratórios Maker, frequentemente atingem níveis de ruído que podem prejudicar a concentração, a comunicação e o bem-estar dos usuários. Sem métricas claras, a gestão do ambiente baseia-se apenas em percepções subjetivas.

**A Solução (O Produto):** 
Desenvolvi um decibelímetro inteligente utilizando hardware micro:bit programado em TypeScript. O dispositivo atua em duas frentes:
1. **Feedback Imediato (Front-end físico):** Avisos visuais na matriz de LED do dispositivo alertam os usuários instantaneamente quando o ruído ultrapassa o limite saudável.
2. **Inteligência de Dados (Back-end/Analytics):** O sistema exporta os dados de captação de áudio via porta serial diretamente para o **Microsoft Excel**, permitindo armazenamento, criação de dashboards e análise histórica.

## 👥 Usuários e Impacto
* **Público-alvo:** Gestores de espaço, professores e frequentadores do laboratório.
* **Impacto:** Transformação de um problema comportamental (barulho) em um dado mensurável. Permite identificar quais dias, horários e tipos de projetos geram picos de ruído, otimizando o agendamento de atividades e melhorando a qualidade de vida no ambiente.

## 📈 Análise de Dados e Métricas
Este projeto foi desenhado com foco em extração de valor através de dados. O fluxo analítico consiste em:
* **Coleta Contínua:** Amostragem do nível de som ambiente em intervalos regulares.
* **Integração:** Envio serial contínuo para estruturação de tabelas no Excel.
* **Ações de Negócio:** A partir dos dados tabulados, é possível gerar gráficos de calor (heatmaps) de uso do laboratório e tomar decisões baseadas em evidências (Data-Driven) sobre a capacidade e lotação do espaço.

## 🛠️ Stack Tecnológico e Ferramentas
* **Hardware:** Placa micro:bit (sensores de som embarcados).
* **Linguagem:** TypeScript / Ecossistema MakeCode.
* **Análise de Dados:** Microsoft Excel (integração via porta serial para Data Logging).

## 🚀 Como reproduzir este projeto
## 🚀 Como reproduzir este projeto

Para editar ou rodar este repositório diretamente no MakeCode:
1. Abra o ambiente [Microsoft MakeCode para micro:bit](https://makecode.microbit.org/).
2. Clique em **Importar** e depois em **Importar URL**.
3. Cole o link deste repositório (`https://github.com/Sandro-Clara/decibelimetro`) e clique em importar.
4. Faça o flash do código para a sua placa micro:bit.
5. Com a placa conectada via USB, abra o Microsoft Excel e ative o suplemento **Data Streamer** para iniciar a captura de dados em tempo real.
---
*Desenvolvido por [Sandro Clara](https://github.com/Sandro-Clara) | Focado na interseção entre Hardware, Software e Análise de Produto.*
#### Metadados (usados para pesquisa, renderização)

* for PXT/microbit
<script src="https://makecode.com/gh-pages-embed.js"></script><script>makeCodeRender("{{ site.makecode.home_url }}", "{{ site.github.owner_name }}/{{ site.github.repository_name }}");</script>

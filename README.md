# Get-Temp 🌡️

Uma API para consultar a temperatura e condições climáticas de qualquer cidade ao redor do mundo. Este projeto utiliza TypeScript, Node.js e Express, integrando dados da API pública [Open-Meteo](https://open-meteo.com/).

## 🚀 Funcionalidades

- **Busca por Nome**: Traduz o nome da cidade em coordenadas geográficas automaticamente.
- **Informações em Tempo Real**: Retorna temperatura atual, sensação térmica, período do dia (dia/noite) e condições climáticas (céu limpo/chuva).

## 🛠️ Tecnologias Utilizadas

![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white) 
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB)
![Open-Meteo API](https://img.shields.io/badge/Open--Meteo-blue?style=for-the-badge&logo=open-meteo&logoColor=white)


## 🔧 Configuração e Instalação

1. Clone o repositório:
   ```bash
   git clone https://github.com/Juan-Foltran/Get-Temp.git
   ```

2. Entre no diretório do projeto:
   ```bash
   cd Get-Temp
   ```

3. Instale as dependências:
   ```bash
   npm install
   ```

## 🏃 Como Rodar a Aplicação

### Modo de Desenvolvimento
```bash
npm run dev
```
### Modo de Produção
```bash
npm run build
npm start
```
Para compilar e rodar o projeto buildado

## API Endpoint 📍


#### Corpo da Requisição (Body):
| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `POST` | `/Get-Temp` | Busca a Temperatur, sensação termica, perido do dia, e condição climática (chuva / tempo limpo). [Detalhes](#Get-Temp-auth-detail) 

<h3 id="Get-Temp-auth-detail">/Get-Temp</h3>

#### Corpo Da requisição
```json
{
  "city": "cidade escolhida"
}
```


#### Resposta (Sucesso - 200 OK):
```json
{
  "City": "Cidade escolhida",
  "Country": "País",
  "state": "estado",
  "Temperature": "temperatura",
  "Apparent temperature": "sensa;'ao térmica",
  "period": "periodo do dia",
  "weather": "condição climática"
}
```

#### Possíveis Erros:
- **400 Bad Request**: Quando o campo `city` não é enviado no corpo da requisição.
- **404 Not Found**: Quando a cidade informada não é encontrada na base de dados geográfica.

## 📄 Fins do projeto

> **Aviso:** Este projeto foi desenvolvido exclusivamente para fins de estudo e aprendizado de tecnologias como Node.js, Typescript, Express, Consumo de API externa.
---
Desenvolvido por [Juan Foltran](https://github.com/Juan-Foltran) 🚀
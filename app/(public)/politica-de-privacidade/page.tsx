import type { Metadata } from "next"
import React from "react"
import Link from "next/link"
import SiteFooter from "@/components/landing/site-footer"
import SiteHeader from "@/components/landing/site-header"

export const metadata: Metadata = {
  title: "Política de Privacidade — HB Tags",
  description:
    "Saiba quais dados a HB Tags recebe pelo site, para que usa, com quem compartilha e como exercer seus direitos.",
}

const supportEmail = "contato@hbtags.com.br"

export default function PrivacyPolicyPage(): React.JSX.Element {
  return (
    <div className="bg-cream text-foreground">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.18em] text-brand uppercase">Privacidade</p>
        <h1 className="mt-3 font-sans text-3xl font-bold tracking-tight text-brand sm:text-4xl">
          Política de Privacidade
        </h1>
        <p className="mt-3 text-sm text-foreground/65">Última revisão: 26 de dezembro de 2026</p>

        <div className="mt-10 flex flex-col gap-10 text-sm leading-relaxed text-foreground/80 sm:text-base">
          <section className="flex flex-col gap-3">
            <p>
              Esta página explica quais dados pessoais a HB Tags recebe pelo site e no atendimento,
              para que usa, com quem compartilha e como você pode exercer seus direitos. Escrevemos
              em linguagem simples de propósito.
            </p>
            <p>
              <strong className="font-semibold text-brand">Quem cuida dos dados:</strong> HB Malheiros
              Comércio Ltda., CNPJ 69.809.006/0001-00, Rua Tucuna, 615, sala 113, Vila Pompéia, São
              Paulo, SP, CEP 05077-010.
            </p>
            <p>
              <strong className="font-semibold text-brand">Canal para assuntos de privacidade:</strong>{" "}
              <a
                href={`mailto:${supportEmail}`}
                className="font-medium text-brand underline underline-offset-2"
              >
                {supportEmail}
              </a>
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-sans text-xl font-bold text-brand">1. Quais dados recebemos</h2>
            <p>
              <strong className="font-semibold text-foreground">Conta.</strong> Quando você cria uma
              conta, recebemos nome, e-mail e senha. No cadastro, você confirma o aceite dos termos.
              Para ativar a conta, enviamos um código de verificação por e-mail.
            </p>
            <p>
              <strong className="font-semibold text-foreground">Pulseira.</strong> Ao ativar uma
              pulseira, você cadastra as informações de quem vai usá-la. O conteúdo depende da
              categoria da tag e pode incluir identidade, dados de saúde, contatos de emergência e
              instruções. Esses dados ficam na página vinculada ao QR code.
            </p>
            <p>
              <strong className="font-semibold text-foreground">Página pública.</strong> Qualquer
              pessoa que escanear o QR code da pulseira consegue ver as informações cadastradas no
              perfil público, inclusive telefones de emergência. Isso é o funcionamento do produto.
            </p>
            <p>
              <strong className="font-semibold text-foreground">WhatsApp e e-mail.</strong> Enquanto a
              pré-venda e a newsletter pelo formulário estão desligadas, os botões de compra e de
              novidades abrem o WhatsApp com uma mensagem já escrita sobre o modelo (e a cor, quando
              houver). Não incluímos linha de protocolo, origem da visita nem código de anúncio. Se
              você escrever para {supportEmail}, recebemos o que você enviar.
            </p>
            <p>
              <strong className="font-semibold text-foreground">Navegador.</strong> Para manter você
              conectado, o site grava o cookie de sessão <code>hb_session</code>, válido por 7 dias.
              No fluxo de confirmação de e-mail e no intervalo para reenviar o código de recuperação
              de senha, usamos armazenamento temporário do navegador (
              <code>sessionStorage</code>). Na área logada, um cookie guarda se a barra lateral está
              aberta. Não usamos cookies de anúncio nem de medição de campanha.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-sans text-xl font-bold text-brand">2. Para que usamos</h2>
            <ul className="flex flex-col gap-2 pl-5">
              <li className="list-disc">criar a conta, confirmar o e-mail e permitir o login;</li>
              <li className="list-disc">
                ativar a pulseira, editar o perfil na conta e mostrar os dados de emergência no QR
                code;
              </li>
              <li className="list-disc">atender pré-venda, dúvidas e pedidos de ajuda pelo suporte;</li>
              <li className="list-disc">cumprir obrigações legais, quando houver.</li>
            </ul>
            <p>Não vendemos seus dados e não usamos suas informações para outra finalidade além das listadas aqui.</p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-sans text-xl font-bold text-brand">3. Base legal</h2>
            <p>Tratamos dados pessoais de acordo com a Lei Geral de Proteção de Dados, a Lei 13.709/2018, com base em:</p>
            <ul className="flex flex-col gap-2 pl-5">
              <li className="list-disc">
                execução de contrato e procedimentos anteriores a ele, quando você cria a conta,
                ativa a pulseira ou pede informações de pré-venda;
              </li>
              <li className="list-disc">consentimento, no aceite feito ao criar a conta;</li>
              <li className="list-disc">
                tutela da saúde, quando alguém escaneia o QR code para ajudar em uma emergência;
              </li>
              <li className="list-disc">cumprimento de obrigação legal, quando a lei exigir.</li>
            </ul>
            <p>
              Dados de saúde são dados pessoais sensíveis. Eles existem no perfil porque fazem parte
              da identificação de emergência cadastrada pelo responsável.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-sans text-xl font-bold text-brand">4. Compartilhamento</h2>
            <p>Não vendemos, não alugamos e não cedemos dados pessoais. Os dados só são compartilhados:</p>
            <ul className="flex flex-col gap-2 pl-5">
              <li className="list-disc">
                com a infraestrutura e a API da HB Tags, na medida necessária para o site e a conta
                funcionarem;
              </li>
              <li className="list-disc">com o WhatsApp, quando você escolhe falar conosco por esse canal;</li>
              <li className="list-disc">
                com quem escanear o QR code, porque a página pública da pulseira mostra o perfil
                cadastrado;
              </li>
              <li className="list-disc">quando houver obrigação legal ou ordem judicial.</li>
            </ul>
            <p>
              Este site não usa Google Tag Manager, Google Analytics, Google Ads nem vídeos do
              YouTube.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-sans text-xl font-bold text-brand">5. Cookies e armazenamento no navegador</h2>
            <p>
              O cookie de sessão é necessário para entrar na área do cliente. Sem ele, o login não se
              mantém. O armazenamento temporário da verificação de e-mail evita envio duplicado e
              controla o intervalo de reenvio. Você pode apagar cookies e dados do site nas
              configurações do navegador; isso encerra a sessão.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-sans text-xl font-bold text-brand">6. Por quanto tempo guardamos</h2>
            <p>
              Os dados da conta e da pulseira ficam guardados enquanto durar a relação com você e
              pelo tempo necessário para cumprir obrigações legais e defender direitos. O cookie de
              sessão vale 7 dias. O armazenamento temporário do navegador some ao fechar a aba ou
              quando o fluxo termina. Você pode pedir a exclusão antes disso, salvo quando a lei
              exigir a guarda.
            </p>
            <p>
              A alteração dos dados cadastrados na pulseira é feita pelo responsável na área da
              conta. O suporte em {supportEmail} também pode ajudar.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-sans text-xl font-bold text-brand">7. Seus direitos</h2>
            <p>A LGPD garante a você, a qualquer momento e sem custo:</p>
            <ul className="flex flex-col gap-2 pl-5">
              <li className="list-disc">confirmar se tratamos dados seus e ter acesso a eles;</li>
              <li className="list-disc">corrigir dados incompletos, errados ou desatualizados;</li>
              <li className="list-disc">
                pedir que dados desnecessários sejam anonimizados, bloqueados ou eliminados;
              </li>
              <li className="list-disc">pedir a portabilidade dos dados para outro fornecedor;</li>
              <li className="list-disc">
                retirar o consentimento e pedir a eliminação dos dados tratados com base nele;
              </li>
              <li className="list-disc">saber com quem compartilhamos seus dados.</li>
            </ul>
            <p>
              Para exercer qualquer um desses direitos, escreva para{" "}
              <a
                href={`mailto:${supportEmail}`}
                className="font-medium text-brand underline underline-offset-2"
              >
                {supportEmail}
              </a>
              . Respondemos em até 15 dias.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-sans text-xl font-bold text-brand">8. Segurança</h2>
            <p>
              O cookie de sessão é httpOnly, o que impede o acesso por script da página. A área
              logada exige sessão válida. O acesso aos dados da conta fica restrito a quem precisa
              deles para o serviço. Nenhum sistema é totalmente imune, mas adotamos as medidas
              técnicas razoáveis para proteger as suas informações.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-sans text-xl font-bold text-brand">9. Crianças e adolescentes</h2>
            <p>
              A conta no site é criada por um adulto responsável. A pulseira Infantil e outras
              categorias podem identificar uma criança, um dependente ou um pet. Nesses casos, quem
              cadastra e autoriza o perfil é o responsável. Não criamos conta em nome de menor de 18
              anos.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-sans text-xl font-bold text-brand">10. Mudanças nesta política</h2>
            <p>
              Esta política pode mudar quando mudarem as ferramentas ou a forma de atendimento. A
              data no topo mostra sempre a última revisão.
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="font-sans text-xl font-bold text-brand">Ficou alguma dúvida sobre os seus dados?</h2>
            <p>
              Escreva para{" "}
              <a
                href={`mailto:${supportEmail}`}
                className="font-medium text-brand underline underline-offset-2"
              >
                {supportEmail}
              </a>
              .
            </p>
            <p>
              <Link href="/" className="font-medium text-brand underline underline-offset-2">
                ← Voltar para a loja
              </Link>
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

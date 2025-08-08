import express from 'express';
import cors from 'cors';
import { MercadoPagoConfig, Payment } from 'mercadopago';

const app = express();
const port = 3001;

// Configuração do Cliente Mercado Pago
const client = new MercadoPagoConfig({ 
    accessToken: 'TEST-3568497776510542-073120-a3f5ba686c6c3857f76c6704cfd07db5-1463603432',
    options: { timeout: 5000 }
});

app.use(cors());
app.use(express.json());

// Rota raiz para evitar erro "Cannot GET /"
app.get('/', (req, res) => {
    res.json({ 
        message: 'Utilar Backend API está funcionando!',
        endpoints: [
            'POST /create_pix_payment',
            'POST /process_payment', 
            'GET /payment_status/:id',
            'POST /webhook',
            'GET /health'
        ]
    });
});

// --- ROTAS DA API ---

// ROTA CORRIGIDA PARA CARTÃO DE CRÉDITO
app.post('/process_payment', async (req, res) => {
    try {
        console.log('Processando pagamento com cartão:', req.body);
        const payment = new Payment(client);

        const body = {
            transaction_amount: req.body.transaction_amount,
            token: req.body.token,
            description: req.body.description,
            installments: req.body.installments,
            payment_method_id: req.body.payment_method_id,
            issuer_id: req.body.issuer_id,
            payer: {
                email: req.body.payer.email,
                identification: {
                    type: req.body.payer.identification.type,
                    number: req.body.payer.identification.number,
                },
            },
        };

        const paymentResult = await payment.create({ body });

        // Retorna o resultado REAL da API para o front-end
        res.status(201).json({
            id: paymentResult.id,
            status: paymentResult.status,
            status_detail: paymentResult.status_detail,
        });

    } catch (error) {
        console.error('Erro ao processar pagamento com cartão:', error);
        const errorMessage = error.cause?.[0]?.description || 'Erro desconhecido';
        res.status(500).json({ error: errorMessage });
    }
});

// ROTA PARA GERAR PAGAMENTO PIX
app.post('/create_pix_payment', async (req, res) => {
    try {
        console.log('Criando pagamento PIX:', req.body);
        const { amount, email, description } = req.body;
        const payment = new Payment(client);

        const body = {
            transaction_amount: Number(amount),
            description: description,
            payment_method_id: 'pix',
            payer: {
                email: email,
            },
        };

        const pixPayment = await payment.create({ body });
        const pixData = pixPayment.point_of_interaction.transaction_data;

        res.status(201).json({
            id: pixPayment.id,
            status: pixPayment.status,
            qr_code_base64: pixData.qr_code_base64,
            qr_code: pixData.qr_code,
        });

    } catch (error) {
        console.error('Erro ao criar pagamento PIX:', error);
        res.status(500).json({ error: 'Não foi possível gerar o PIX.' });
    }
});

// ROTA PARA VERIFICAR STATUS DO PAGAMENTO
app.get('/payment_status/:id', async (req, res) => {
    try {
        console.log('Verificando status do pagamento:', req.params.id);
        const payment = new Payment(client);
        const paymentResult = await payment.get({ id: req.params.id });
        
        res.json({
            id: paymentResult.id,
            status: paymentResult.status,
            status_detail: paymentResult.status_detail,
        });
    } catch (error) {
        console.error('Erro ao verificar status do pagamento:', error);
        res.status(500).json({ error: 'Erro ao verificar status do pagamento' });
    }
});

// ROTA DE WEBHOOK PARA CONFIRMAÇÃO DO PIX
app.post('/webhook', (req, res) => {
    const notification = req.body;
    console.log('Webhook recebido:', notification);

    if (notification.type === 'payment') {
        const paymentId = notification.data.id;
        console.log(`Notificação de pagamento recebida para o ID: ${paymentId}`);
        
        // AQUI você deve buscar o pagamento na API do Mercado Pago para verificar o status.
        // Se o status for "approved", você atualiza o seu banco de dados,
        // envia o e-mail de confirmação final, etc.
    }

    res.status(200).send('OK'); // Sempre responda 200 para o Mercado Pago
});

// Rota de health check
app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'Server is running' });
});

app.listen(port, () => {
    console.log(`🚀 [dev:backend] Servidor rodando na porta ${port}`);
    console.log(`📡 Backend disponível em: http://localhost:${port}`);
});
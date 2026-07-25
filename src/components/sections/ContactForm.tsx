import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactFormSchema, type ContactFormData } from '../../lib/schemas';
import { SERVICE_TYPES } from '../../lib/constants';
import { Button } from '../ui/Button';
import { FormField, FormSelect, FormTextArea } from '../ui/FormField';

type SubmissionState = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm() {
  const [submissionState, setSubmissionState] = useState<SubmissionState>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmissionState('submitting');
    setErrorMessage('');

    try {
      const formEndpoint = import.meta.env.VITE_FORM_ENDPOINT;
      const accessKey = import.meta.env.VITE_FORM_ACCESS_KEY;

      if (!formEndpoint || !accessKey) {
        throw new Error('Configuração de formulário não encontrada');
      }

      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Access-Key': accessKey,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Erro ao enviar formulário');
      }

      setSubmissionState('success');
      reset();
      setTimeout(() => setSubmissionState('idle'), 5000);
    } catch (error) {
      setSubmissionState('error');
      setErrorMessage(
        error instanceof Error ? error.message : 'Erro ao enviar formulário. Tente novamente.'
      );
    }
  };

  const serviceTypeOptions = SERVICE_TYPES.map((type) => ({
    value: type,
    label: type,
  }));

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Status Messages */}
      {submissionState === 'success' && (
        <div
          className="p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg"
          role="alert"
          aria-live="polite"
        >
          Formulário enviado com sucesso! Entraremos em contacto em breve.
        </div>
      )}

      {submissionState === 'error' && (
        <div
          className="p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg"
          role="alert"
          aria-live="polite"
        >
          <p>{errorMessage}</p>
          <button
            type="button"
            onClick={() => {
              setSubmissionState('idle');
              setErrorMessage('');
            }}
            className="mt-2 text-red-700 underline hover:no-underline"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {/* Form Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          id="nome"
          label="Nome *"
          placeholder="O seu nome"
          {...register('nome')}
          error={errors.nome}
          disabled={submissionState === 'submitting'}
        />

        <FormField
          id="email"
          label="Email *"
          type="email"
          placeholder="seu@email.com"
          {...register('email')}
          error={errors.email}
          disabled={submissionState === 'submitting'}
        />

        <FormField
          id="telefone"
          label="Telemóvel"
          type="tel"
          placeholder="+351 9xx xxx xxx"
          {...register('telefone')}
          error={errors.telefone}
          disabled={submissionState === 'submitting'}
        />

        <FormField
          id="localizacao"
          label="Localização do Imóvel *"
          placeholder="ex: Caparica, Almada, etc"
          {...register('localizacao')}
          error={errors.localizacao}
          disabled={submissionState === 'submitting'}
        />
      </div>

      <FormField
        id="morada"
        label="Morada (opcional)"
        placeholder="Rua, número, código postal"
        {...register('morada')}
        error={errors.morada}
        disabled={submissionState === 'submitting'}
      />

      <FormSelect
        id="tipoServico"
        label="Tipo de Serviço *"
        options={serviceTypeOptions}
        {...register('tipoServico')}
        error={errors.tipoServico}
        disabled={submissionState === 'submitting'}
      />

      <FormTextArea
        id="descricao"
        label="Descrição do Projeto *"
        placeholder="Descreva os trabalhos que pretende realizar..."
        rows={6}
        {...register('descricao')}
        error={errors.descricao}
        disabled={submissionState === 'submitting'}
      />

      <Button
        type="submit"
        variant="primary"
        size="lg"
        isLoading={submissionState === 'submitting'}
        disabled={submissionState === 'submitting'}
        className="w-full"
      >
        {submissionState === 'submitting' ? 'Enviando...' : 'Enviar Orçamento'}
      </Button>

      <p className="text-gray-600 text-sm text-center">
        * Campos obrigatórios
      </p>
    </form>
  );
}

'use client';

import React, { useState } from 'react';
import { Mail, Github, GraduationCap, Send, CheckCircle, AlertTriangle, FileText } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    institucion: '',
    mensaje: '',
  });

  const [status, setStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    const body = new FormData();
    body.append('access_key', 'ccc57100-e335-4996-aa84-f6678ca7a83d');
    body.append('subject', 'Consulta TFC UNL - Teledetección y Ley de Bosques');
    body.append('from_name', 'Web TFC UNL AgTech');
    body.append('nombre', formData.nombre);
    body.append('email', formData.email);
    body.append('institucion', formData.institucion);
    body.append('mensaje', formData.mensaje);

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: body,
      });

      const json = await res.json();

      if (json.success) {
        setStatus({
          type: 'success',
          msg: '¡Mensaje enviado con éxito! Gracias por tu interés en el proyecto de investigación.',
        });
        setFormData({ nombre: '', email: '', institucion: '', mensaje: '' });
      } else {
        throw new Error();
      }
    } catch (err) {
      setStatus({
        type: 'error',
        msg: 'No se pudo enviar el formulario. Podés revisar el código en nuestro repositorio de GitHub.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contacto" className="bg-[#0d3a41] py-24 px-[5%] border-t border-[#e6ff2a]/15 relative">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <div className="font-['Barlow_Condensed'] font-semibold text-sm tracking-[3px] uppercase text-[#e6ff2a] mb-2">
            CONTACTO Y DOCUMENTACIÓN COMPLETA
          </div>
          <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl uppercase tracking-tight">
            CONTACTO <span className="text-[#e6ff2a]">ACADÉMICO</span>
          </h2>
          <p className="text-[#898a8e] text-base mt-2">
            Trabajo Final de Carrera (TFC) — Licenciatura en Administración Agraria (UNL).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Form */}
          <div className="lg:col-span-7 bg-[#08282d] p-8 rounded-2xl border border-white/10 shadow-2xl">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label className="font-['Barlow_Condensed'] font-semibold text-sm uppercase tracking-wider text-[#898a8e] block mb-1">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  name="nombre"
                  required
                  value={formData.nombre}
                  onChange={handleChange}
                  placeholder="Ej. Ing. Carlos Rodríguez"
                  className="w-full bg-[#0d3a41] border border-white/15 rounded-lg px-4 py-3 text-[#f7f6f1] placeholder-[#898a8e]/60 focus:outline-none focus:border-[#e6ff2a] transition-colors"
                />
              </div>

              <div>
                <label className="font-['Barlow_Condensed'] font-semibold text-sm uppercase tracking-wider text-[#898a8e] block mb-1">
                  Email de contacto *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="contacto@ejemplo.com"
                  className="w-full bg-[#0d3a41] border border-white/15 rounded-lg px-4 py-3 text-[#f7f6f1] placeholder-[#898a8e]/60 focus:outline-none focus:border-[#e6ff2a] transition-colors"
                />
              </div>

              <div>
                <label className="font-['Barlow_Condensed'] font-semibold text-sm uppercase tracking-wider text-[#898a8e] block mb-1">
                  Institución / Empresa
                </label>
                <input
                  type="text"
                  name="institucion"
                  value={formData.institucion}
                  onChange={handleChange}
                  placeholder="UNL / Productor Ganadero / Establecimiento"
                  className="w-full bg-[#0d3a41] border border-white/15 rounded-lg px-4 py-3 text-[#f7f6f1] placeholder-[#898a8e]/60 focus:outline-none focus:border-[#e6ff2a] transition-colors"
                />
              </div>

              <div>
                <label className="font-['Barlow_Condensed'] font-semibold text-sm uppercase tracking-wider text-[#898a8e] block mb-1">
                  Mensaje o Consulta sobre el Proyecto
                </label>
                <textarea
                  name="mensaje"
                  rows="4"
                  value={formData.mensaje}
                  onChange={handleChange}
                  placeholder="Escribinos tus sugerencias, preguntas sobre el modelo YOLO o metodológicas..."
                  className="w-full bg-[#0d3a41] border border-white/15 rounded-lg px-4 py-3 text-[#f7f6f1] placeholder-[#898a8e]/60 focus:outline-none focus:border-[#e6ff2a] transition-colors resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#e6ff2a] text-[#08282d] font-['Barlow_Condensed'] font-extrabold text-base tracking-[1.5px] uppercase py-4 rounded-lg hover:bg-white transition-colors duration-200 shadow-lg shadow-[#e6ff2a]/15 flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? 'Enviando...' : '▸ Enviar Consulta Académica'}</span>
              </button>

              {status && (
                <div
                  className={`p-4 rounded-lg text-sm flex items-center gap-2 ${
                    status.type === 'success'
                      ? 'bg-[#e6ff2a]/15 border border-[#e6ff2a]/40 text-[#e6ff2a]'
                      : 'bg-red-500/15 border border-red-500/40 text-red-400'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle className="w-5 h-5 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 shrink-0" />
                  )}
                  <span>{status.msg}</span>
                </div>
              )}
            </form>
          </div>

          {/* Right Links & Repo Box */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              {/* GitHub Box */}
              <a
                href="https://github.com/Wschanzze/TPF-UNL"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#08282d]/60 border border-white/10 hover:border-[#e6ff2a]/40 p-5 rounded-xl flex items-center gap-4 text-[#f7f6f1] transition-all hover:bg-[#08282d] group"
              >
                <div className="p-3.5 bg-[#e6ff2a]/10 rounded-xl text-[#e6ff2a] group-hover:bg-[#e6ff2a] group-hover:text-[#08282d] transition-colors">
                  <Github className="w-7 h-7" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#898a8e]">Código Fuente & Dataset</div>
                  <div className="font-['Barlow_Condensed'] font-extrabold text-xl text-[#f7f6f1]">
                    github.com/Wschanzze/TPF-UNL
                  </div>
                  <div className="text-xs text-[#e6ff2a] mt-0.5 font-mono">
                    Repositorio oficial del TFC
                  </div>
                </div>
              </a>

              {/* UNL Info */}
              <div className="bg-[#08282d]/60 border border-white/10 p-5 rounded-xl flex items-center gap-4 text-[#f7f6f1]">
                <div className="p-3.5 bg-[#e6ff2a]/10 rounded-xl text-[#e6ff2a]">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#898a8e]">Institución Académica</div>
                  <div className="font-['Barlow_Condensed'] font-extrabold text-lg text-[#f7f6f1]">
                    Universidad Nacional del Litoral
                  </div>
                  <div className="text-xs text-[#898a8e]">
                    Licenciatura en Administración Agraria
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#e6ff2a]/10 border border-[#e6ff2a]/20 p-5 rounded-xl text-sm flex items-start gap-3">
              <FileText className="w-5 h-5 text-[#e6ff2a] shrink-0 mt-0.5" />
              <div>
                <strong className="text-[#e6ff2a] font-['Barlow_Condensed'] text-base uppercase block">
                  Citas y Documentación Oficial
                </strong>
                <span className="text-[#898a8e] text-xs leading-relaxed block mt-0.5">
                  Ley Nacional N° 26.331 de Presupuestos Mínimos de Protección Ambiental de los Bosques Nativos y Ley Provincial de Entre Ríos N° 10.284.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

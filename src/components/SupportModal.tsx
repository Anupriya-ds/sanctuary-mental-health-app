'use client';

import React from 'react';
import { LifeBuoy, PhoneCall, MessageSquare, ShieldAlert, Heart, X } from 'lucide-react';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SupportModal: React.FC<SupportModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-sanctuary-charcoal/50 backdrop-blur-md animate-fade-in">
      <div className="bg-white rounded-4xl p-6 sm:p-8 max-w-lg w-full border border-sanctuary-cardBorder shadow-cozy-lg relative">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-2xl bg-sanctuary-card hover:bg-sanctuary-cardBorder text-sanctuary-charcoalMuted transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2.5 rounded-2xl bg-sanctuary-terracottaLight text-sanctuary-terracottaDark">
            <LifeBuoy className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-sanctuary-charcoal">
              Sanctuary Safe Support
            </h3>
            <p className="text-xs text-sanctuary-charcoalMuted">
              You do not have to walk through heavy moments alone
            </p>
          </div>
        </div>

        <div className="my-4 p-4 rounded-2xl bg-sanctuary-terracottaLight/50 border border-sanctuary-terracotta/30 text-xs text-sanctuary-terracottaDark leading-relaxed flex items-start space-x-2">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            If you or someone you know is in immediate physical danger, experiencing severe distress, or having thoughts of self-harm, please reach out to dedicated compassionate professionals who are available 24/7.
          </span>
        </div>

        <div className="space-y-3 my-6">
          <a
            href="tel:988"
            className="p-4 rounded-2xl bg-sanctuary-card hover:bg-sanctuary-cardBorder/70 border border-sanctuary-cardBorder flex items-center justify-between transition-all group"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-white text-sanctuary-charcoal">
                <PhoneCall className="w-5 h-5 text-sanctuary-terracotta" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-sanctuary-charcoal">988 Suicide & Crisis Lifeline</h4>
                <p className="text-xs text-sanctuary-charcoalMuted">Free, confidential 24/7 call or text (US & Canada)</p>
              </div>
            </div>
            <span className="text-xs font-bold text-sanctuary-terracotta group-hover:underline">Call 988</span>
          </a>

          <a
            href="sms:741741?body=HOME"
            className="p-4 rounded-2xl bg-sanctuary-card hover:bg-sanctuary-cardBorder/70 border border-sanctuary-cardBorder flex items-center justify-between transition-all group"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-white text-sanctuary-charcoal">
                <MessageSquare className="w-5 h-5 text-sanctuary-sageDark" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-sanctuary-charcoal">Crisis Text Line</h4>
                <p className="text-xs text-sanctuary-charcoalMuted">Text HOME to 741741 for 24/7 crisis counseling</p>
              </div>
            </div>
            <span className="text-xs font-bold text-sanctuary-sageDark group-hover:underline">Text 741741</span>
          </a>

          <a
            href="https://findahelpline.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-2xl bg-sanctuary-card hover:bg-sanctuary-cardBorder/70 border border-sanctuary-cardBorder flex items-center justify-between transition-all group"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-white text-sanctuary-charcoal">
                <Heart className="w-5 h-5 text-sanctuary-lavender" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-sanctuary-charcoal">International Support Directory</h4>
                <p className="text-xs text-sanctuary-charcoalMuted">Free helplines in over 130 countries worldwide</p>
              </div>
            </div>
            <span className="text-xs font-bold text-sanctuary-charcoalMuted group-hover:underline">Find Helpline →</span>
          </a>
        </div>

        <div className="text-center pt-2">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-2xl bg-sanctuary-charcoal text-white text-xs font-bold shadow-cozy hover:bg-sanctuary-charcoalMuted transition-colors"
          >
            Return to Sanctuary
          </button>
        </div>
      </div>
    </div>
  );
};

"use client";

interface Report {
  animal_identified: string;
  breed_guess: string;
  health_status: "healthy" | "sick" | "cannot_determine";
  confidence: string;
  disease_suspected: string;
  symptoms_observed: string[];
  body_parts_affected: string[];
  severity: string;
  vet_urgency: "urgent" | "monitor_2_3_days" | "not_urgent";
  urgency_reason: string;
  gharelu_upchar: Array<{
    remedy: string;
    ingredients: string;
    preparation: string;
    how_to_use: string;
    frequency: string;
  }>;
  veterinary_medicines: Array<{
    medicine_name: string;
    generic_name: string;
    dosage: string;
    route: string;
    frequency: string;
    where_to_buy: string;
    price_estimate: string;
  }>;
  diet_advice: string;
  isolation_needed: boolean;
  prevention_tips: string[];
  when_to_call_vet: string;
  prognosis: string;
}

interface HealthReportProps {
  report: Report;
}

const statusConfig = {
  healthy: { bg: "bg-green-100", border: "border-green-400", text: "text-green-800", icon: "✅", label: "Swasth / Healthy" },
  sick: { bg: "bg-red-100", border: "border-red-400", text: "text-red-800", icon: "🤒", label: "Bimar / Sick" },
  cannot_determine: { bg: "bg-yellow-100", border: "border-yellow-400", text: "text-yellow-800", icon: "❓", label: "Pata Nahi / Cannot Determine" },
};

const urgencyConfig = {
  urgent: { bg: "bg-red-600", text: "⚠️ TURANT DOCTOR BULAYEIN / URGENT VET VISIT" },
  monitor_2_3_days: { bg: "bg-yellow-500", text: "👁️ 2-3 Din Dekhein / Monitor for 2-3 days" },
  not_urgent: { bg: "bg-green-600", text: "✅ Abhi Doctor Zaruri Nahi / Not Urgent" },
};

export default function HealthReport({ report }: HealthReportProps) {
  const status = statusConfig[report.health_status] || statusConfig.cannot_determine;
  const urgency = urgencyConfig[report.vet_urgency] || urgencyConfig.monitor_2_3_days;

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4 pb-8">

      {/* Header Card */}
      <div className={`rounded-2xl border-2 ${status.border} ${status.bg} p-5`}>
        <div className="flex items-center gap-3 mb-3">
          <span className="text-4xl">{status.icon}</span>
          <div>
            <h2 className={`text-xl font-bold ${status.text}`}>{report.animal_identified}</h2>
            <p className="text-gray-600 text-sm">{report.breed_guess}</p>
          </div>
        </div>
        <div className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${status.text} bg-white/60`}>
          {status.label}
        </div>
        <span className="ml-2 text-xs text-gray-500">Confidence: {report.confidence}</span>
      </div>

      {/* Vet Urgency Banner */}
      <div className={`${urgency.bg} text-white rounded-2xl p-4 text-center font-bold text-base`}>
        {urgency.text}
        <p className="text-sm font-normal mt-1 opacity-90">{report.urgency_reason}</p>
      </div>

      {/* Disease + Symptoms */}
      {report.disease_suspected && report.disease_suspected !== "None" && (
        <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4">
          <h3 className="font-bold text-orange-800 text-base mb-2">🦠 Suspected Bimari / Disease</h3>
          <p className="text-orange-700 font-semibold text-lg">{report.disease_suspected}</p>
          {report.severity && (
            <span className="mt-2 inline-block bg-orange-200 text-orange-800 px-3 py-1 rounded-full text-xs font-bold">
              Severity: {report.severity.toUpperCase()}
            </span>
          )}
        </div>
      )}

      {/* Symptoms */}
      {report.symptoms_observed?.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-2xl p-4">
          <h3 className="font-bold text-gray-800 text-base mb-3">👁️ Dikhne Wale Lakshan / Symptoms Observed</h3>
          <ul className="space-y-2">
            {report.symptoms_observed.map((symptom, i) => (
              <li key={i} className="flex items-start gap-2 text-gray-700 text-sm">
                <span className="text-red-400 mt-0.5 flex-shrink-0">•</span>
                {symptom}
              </li>
            ))}
          </ul>
          {report.body_parts_affected?.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {report.body_parts_affected.map((part, i) => (
                <span key={i} className="bg-red-100 text-red-700 px-2 py-1 rounded-lg text-xs font-medium">
                  {part}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Gharelu Upchar */}
      {report.gharelu_upchar?.length > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-4">
          <h3 className="font-bold text-green-800 text-base mb-3">🌿 Gharelu Upchar / Home Remedies</h3>
          <div className="space-y-4">
            {report.gharelu_upchar.map((remedy, i) => (
              <div key={i} className="bg-white rounded-xl p-4 border border-green-100">
                <p className="font-bold text-green-700 mb-2">#{i + 1} {remedy.remedy}</p>
                <div className="space-y-1.5 text-sm text-gray-700">
                  <p><span className="font-medium text-gray-900">Samagri:</span> {remedy.ingredients}</p>
                  <p><span className="font-medium text-gray-900">Banane ka tarika:</span> {remedy.preparation}</p>
                  <p><span className="font-medium text-gray-900">Kaise dein:</span> {remedy.how_to_use}</p>
                  <p><span className="font-medium text-gray-900">Kitni baar:</span> {remedy.frequency}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Veterinary Medicines */}
      {report.veterinary_medicines?.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
          <h3 className="font-bold text-blue-800 text-base mb-3">💊 Veterinary Davaiyaan / Medicines</h3>
          <div className="space-y-3">
            {report.veterinary_medicines.map((med, i) => (
              <div key={i} className="bg-white rounded-xl p-4 border border-blue-100">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <p className="font-bold text-blue-800">{med.medicine_name}</p>
                    <p className="text-xs text-gray-500">{med.generic_name}</p>
                  </div>
                  {med.price_estimate && (
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded-lg text-xs font-bold flex-shrink-0">
                      {med.price_estimate}
                    </span>
                  )}
                </div>
                <div className="space-y-1 text-sm text-gray-700">
                  <p><span className="font-medium">Dose:</span> {med.dosage}</p>
                  <p><span className="font-medium">Route:</span> {med.route}</p>
                  <p><span className="font-medium">Frequency:</span> {med.frequency}</p>
                  <p><span className="font-medium text-green-700">Kahan milegi:</span> {med.where_to_buy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Diet Advice */}
      {report.diet_advice && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
          <h3 className="font-bold text-yellow-800 text-base mb-2">🌾 Khaana-Peena / Diet Advice</h3>
          <p className="text-yellow-700 text-sm">{report.diet_advice}</p>
          {report.isolation_needed && (
            <div className="mt-3 bg-red-100 text-red-700 rounded-xl p-3 text-sm font-medium">
              ⚠️ Is pashu ko baki janwaron se alag rakhein / Keep isolated from other animals
            </div>
          )}
        </div>
      )}

      {/* Prevention Tips */}
      {report.prevention_tips?.length > 0 && (
        <div className="bg-purple-50 border border-purple-200 rounded-2xl p-4">
          <h3 className="font-bold text-purple-800 text-base mb-3">🛡️ Bachav ke Tips / Prevention</h3>
          <ul className="space-y-2">
            {report.prevention_tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-2 text-purple-700 text-sm">
                <span className="flex-shrink-0 mt-0.5">✓</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* When to call vet */}
      {report.when_to_call_vet && (
        <div className="bg-red-50 border-2 border-red-300 rounded-2xl p-4">
          <h3 className="font-bold text-red-800 text-base mb-2">🚨 Doctor Ko Kab Bulayein / Emergency Signs</h3>
          <p className="text-red-700 text-sm">{report.when_to_call_vet}</p>
        </div>
      )}

      {/* Prognosis */}
      {report.prognosis && (
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4">
          <h3 className="font-bold text-gray-800 text-base mb-2">📈 Recovery Outlook / Prognosis</h3>
          <p className="text-gray-700 text-sm">{report.prognosis}</p>
        </div>
      )}

      {/* Disclaimer */}
      <div className="bg-gray-100 rounded-2xl p-4 text-center">
        <p className="text-gray-500 text-xs">
          ⚕️ Yeh AI-based analysis hai. Gambhir bimari mein hamesha qualified veterinary doctor se milein.
          <br />This is AI-assisted analysis. Always consult a qualified vet for serious conditions.
        </p>
      </div>
    </div>
  );
}
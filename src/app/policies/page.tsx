import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PrivacyPolicy from '@/pages/policies/PrivacyPolicy';
import TermsAndConditions from '@/pages/policies/TermsAndConditions';
import ShippingPolicy from '@/pages/policies/ShippingPolicy';
import CancellationRefundPolicy from '@/pages/policies/CancellationRefundPolicy';
import NotFound from '@/pages/NotFound';

const pageTitles: Record<string, string> = {
  'privacy': 'Privacy Policy',
  'terms': 'Terms & Conditions',
  'shipping': 'Shipping Policy',
  'cancellation-refund': 'Cancellation & Refund Policy'
};

const policyComponents = {
  'privacy': PrivacyPolicy,
  'terms': TermsAndConditions,
  'shipping': ShippingPolicy,
  'cancellation-refund': CancellationRefundPolicy,
} as const;

const PolicyPage = () => {
  const { policy = '' } = useParams<{ policy: string }>();
  const navigate = useNavigate();
  
  useEffect(() => {
    const title = policy && pageTitles[policy] ? pageTitles[policy] : 'Page Not Found';
    document.title = `${title} | ABU Accessories`;
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', `View our ${title.toLowerCase()} for ABU Accessories.`);
    }
  }, [policy]);

  const PolicyComponent = policy && policy in policyComponents 
    ? policyComponents[policy as keyof typeof policyComponents]
    : null;

  if (!PolicyComponent) {
    navigate('/404');
    return null;
  }

  return <PolicyComponent />;
}

export default PolicyPage;
